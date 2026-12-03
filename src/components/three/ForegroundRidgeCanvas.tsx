import { useEffect, useRef } from 'react';

function createRng(initialSeed: number) {
  let seed = initialSeed;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

interface CurvePoint {
  x: number;
  y: number;
  nx: number;
  ny: number;
  thickness: number;
}

function cubicBezier(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number]
): [number, number] {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
  ];
}

function drawMicroBlossom(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  palette: 'violet' | 'lilac' | 'amber',
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  const petals = palette === 'amber' ? 8 : 5;
  const petalColor =
    palette === 'amber'
      ? 'rgba(251, 146, 60, 0.92)'
      : palette === 'lilac'
      ? 'rgba(196, 181, 253, 0.88)'
      : 'rgba(139, 92, 246, 0.85)';

  // Soft bloom halo
  const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 2.4);
  halo.addColorStop(
    0,
    palette === 'amber' ? 'rgba(251, 146, 60, 0.34)' : 'rgba(167, 139, 250, 0.28)'
  );
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = petalColor;
  for (let i = 0; i < petals; i++) {
    const angle = (i / petals) * Math.PI * 2;
    ctx.save();
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(radius * 0.65, 0, radius * 0.58, radius * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Luminous blossom core
  ctx.fillStyle = palette === 'amber' ? '#fef3c7' : '#f5f3ff';
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1, radius * 0.24), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Merender siluet lengkung organik-kosmik bertekstur halus (mossy ridge) dengan
 * kanal alfa transparan sejati agar tipografi raksasa di belakangnya terpotong secara alami.
 */
export default function ForegroundRidgeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderRidge = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(320, Math.round(rect.width || window.innerWidth));
      const height = Math.max(260, Math.round(rect.height || window.innerHeight * 0.72));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const rand = createRng(902147);

      // Main sculptural diagonal arch sweeping higher so it kisses the lower edge of KOSMIKA at rest
      const p0: [number, number] = [-width * 0.06, height * 0.88];
      const p1: [number, number] = [width * 0.28, height * 0.32];
      const p2: [number, number] = [width * 0.64, height * 0.28];
      const p3: [number, number] = [width * 1.08, height * 0.9];

      // Fuller, organically curved upper bough branching right-upward
      const b0: [number, number] = [width * 0.48, height * 0.42];
      const b1: [number, number] = [width * 0.64, height * 0.28];
      const b2: [number, number] = [width * 0.76, height * 0.2];
      const b3: [number, number] = [width * 0.86, height * 0.14];

      const sampleCurve = (
        c0: [number, number],
        c1: [number, number],
        c2: [number, number],
        c3: [number, number],
        steps: number,
        baseThickness: number,
        taperEnd = false
      ): CurvePoint[] => {
        const pts: CurvePoint[] = [];
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const [x, y] = cubicBezier(t, c0, c1, c2, c3);
          const [x2, y2] = cubicBezier(Math.min(1, t + 0.01), c0, c1, c2, c3);
          const dx = x2 - x;
          const dy = y2 - y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = dy / len;
          const ny = -dx / len;
          const thickFactor = taperEnd
            ? Math.pow(1 - t, 0.72) * 0.92 + 0.14
            : 0.82 + Math.sin(t * Math.PI) * 0.36;
          pts.push({ x, y, nx, ny, thickness: baseThickness * thickFactor });
        }
        return pts;
      };

      const mainThick = Math.max(78, height * 0.24);
      const boughThick = Math.max(38, height * 0.13);
      const mainPoints = sampleCurve(p0, p1, p2, p3, 120, mainThick, false);
      const boughPoints = sampleCurve(b0, b1, b2, b3, 60, boughThick, true);

      // 1) Soft atmospheric violet backlight halo along the upper contour
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      mainPoints.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y - pt.thickness * 0.32);
        else ctx.lineTo(pt.x, pt.y - pt.thickness * 0.32);
      });
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.28)';
      ctx.lineWidth = mainThick * 1.45;
      ctx.filter = 'blur(28px)';
      ctx.stroke();

      ctx.beginPath();
      boughPoints.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.32)';
      ctx.lineWidth = boughThick * 1.55;
      ctx.stroke();
      ctx.restore();

      // 2) Solid obsidian-indigo under-curtain sealing the lower arch seamlessly into #030712
      ctx.save();
      ctx.beginPath();
      mainPoints.forEach((pt, idx) => {
        const jitter = Math.sin(idx * 0.45) * 3;
        const ux = pt.x + pt.nx * (pt.thickness * 0.46 + jitter);
        const uy = pt.y + pt.ny * (pt.thickness * 0.46 + jitter);
        if (idx === 0) ctx.moveTo(ux, uy);
        else ctx.lineTo(ux, uy);
      });
      ctx.lineTo(width * 1.08, height + 20);
      ctx.lineTo(-width * 0.08, height + 20);
      ctx.closePath();

      const bodyGrad = ctx.createLinearGradient(0, height * 0.18, 0, height);
      bodyGrad.addColorStop(0, '#361a68');
      bodyGrad.addColorStop(0.28, '#1a0e3a');
      bodyGrad.addColorStop(0.62, '#090617');
      bodyGrad.addColorStop(1, '#030712');
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.restore();

      // 3) Sculpted protruding upper branch bough
      ctx.save();
      ctx.beginPath();
      boughPoints.forEach((pt, idx) => {
        const ux = pt.x + pt.nx * pt.thickness * 0.48;
        const uy = pt.y + pt.ny * pt.thickness * 0.48;
        if (idx === 0) ctx.moveTo(ux, uy);
        else ctx.lineTo(ux, uy);
      });
      for (let idx = boughPoints.length - 1; idx >= 0; idx--) {
        const pt = boughPoints[idx];
        const lx = pt.x - pt.nx * pt.thickness * 0.58;
        const ly = pt.y - pt.ny * pt.thickness * 0.58;
        ctx.lineTo(lx, ly);
      }
      ctx.closePath();
      const boughGrad = ctx.createLinearGradient(
        b0[0],
        b0[1] - 40,
        b3[0],
        b3[1] + 50
      );
      boughGrad.addColorStop(0, '#1e0e3f');
      boughGrad.addColorStop(0.55, '#3b1d74');
      boughGrad.addColorStop(1, '#1c1036');
      ctx.fillStyle = boughGrad;
      ctx.fill();
      ctx.restore();

      // 4) Dense velvet mossy micro-filament fibers along both contours
      const drawMossFibers = (points: CurvePoint[], density: number) => {
        ctx.save();
        ctx.lineCap = 'round';
        for (let i = 0; i < density; i++) {
          const idx = Math.floor(rand() * points.length);
          const pt = points[idx];
          const edgeBias = rand() < 0.65 ? 0.44 + (rand() - 0.5) * 0.16 : (rand() - 0.5) * 0.9;
          const ox = pt.x + pt.nx * pt.thickness * edgeBias + (rand() - 0.5) * 9;
          const oy = pt.y + pt.ny * pt.thickness * edgeBias + (rand() - 0.5) * 9;

          const angle = Math.atan2(pt.ny, pt.nx) + (rand() - 0.5) * 1.15;
          const length = 6 + rand() * 15;
          const ex = ox + Math.cos(angle) * length;
          const ey = oy + Math.sin(angle) * length;

          const isRim = edgeBias > 0.24;
          const alpha = isRim ? 0.34 + rand() * 0.42 : 0.24 + rand() * 0.32;
          ctx.strokeStyle = isRim
            ? rand() > 0.3
              ? `rgba(167, 139, 250, ${alpha.toFixed(2)})`
              : `rgba(196, 181, 253, ${alpha.toFixed(2)})`
            : `rgba(46, 22, 92, ${alpha.toFixed(2)})`;
          ctx.lineWidth = 0.85 + rand() * 1.35;

          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        }
        ctx.restore();
      };

      drawMossFibers(mainPoints, 2300);
      drawMossFibers(boughPoints, 850);

      // 5) Soft diffused organic rim highlight (no sharp geometric stroke line)
      ctx.save();
      ctx.beginPath();
      mainPoints.forEach((pt, idx) => {
        const ux = pt.x + pt.nx * pt.thickness * 0.44;
        const uy = pt.y + pt.ny * pt.thickness * 0.44;
        if (idx === 0) ctx.moveTo(ux, uy);
        else ctx.lineTo(ux, uy);
      });
      const rimGrad = ctx.createLinearGradient(0, 0, width, 0);
      rimGrad.addColorStop(0, 'rgba(139, 92, 246, 0.08)');
      rimGrad.addColorStop(0.32, 'rgba(196, 181, 253, 0.38)');
      rimGrad.addColorStop(0.65, 'rgba(167, 139, 250, 0.42)');
      rimGrad.addColorStop(1, 'rgba(139, 92, 246, 0.08)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 7;
      ctx.filter = 'blur(4px)';
      ctx.stroke();
      ctx.restore();

      // 6) Bioluminescent violet/lilac micro-blossoms across the mossy arch
      const drawBlossomField = (points: CurvePoint[], count: number, amberChance: number) => {
        for (let i = 0; i < count; i++) {
          const tIdx = Math.floor(rand() * points.length);
          const pt = points[tIdx];
          const band = (rand() - 0.35) * pt.thickness * 1.05;
          const bx = pt.x + pt.nx * band + (rand() - 0.5) * 18;
          const by = pt.y + pt.ny * band + (rand() - 0.5) * 14;
          const isAmber = rand() < amberChance;
          const palette: 'violet' | 'lilac' | 'amber' = isAmber
            ? 'amber'
            : rand() > 0.45
            ? 'violet'
            : 'lilac';
          const radius = isAmber ? 4.5 + rand() * 5.2 : 2.6 + rand() * 4.2;
          drawMicroBlossom(ctx, bx, by, radius, palette, rand() * Math.PI * 2);
        }
      };

      drawBlossomField(mainPoints, 155, 0.14);
      drawBlossomField(boughPoints, 38, 0.08);

      // Extra warm marigold blossom clusters on lower-left and lower-right slopes (matching reference)
      const clusterIndices = [16, 20, 24, 92, 96, 100];
      clusterIndices.forEach((ci) => {
        const pt = mainPoints[Math.min(mainPoints.length - 1, ci)];
        for (let k = 0; k < 4; k++) {
          const bx = pt.x + (rand() - 0.5) * 44;
          const by = pt.y + (rand() - 0.35) * 34;
          drawMicroBlossom(ctx, bx, by, 5.2 + rand() * 4.5, 'amber', rand() * Math.PI);
        }
      });

      // 7) Subtle hovering luminous pollen motes floating just above the ridge
      for (let i = 0; i < 42; i++) {
        const pt = mainPoints[Math.floor(rand() * mainPoints.length)];
        const mx = pt.x + (rand() - 0.5) * 34;
        const my = pt.y + pt.ny * (pt.thickness * 0.65 + rand() * 38);
        const r = 1 + rand() * 1.9;
        ctx.fillStyle =
          rand() > 0.25 ? 'rgba(221, 214, 254, 0.7)' : 'rgba(253, 186, 116, 0.78)';
        ctx.beginPath();
        ctx.arc(mx, my, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    renderRidge();
    window.addEventListener('resize', renderRidge);
    return () => window.removeEventListener('resize', renderRidge);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="foreground-ridge-canvas"
      aria-hidden="true"
      className="h-full w-full block"
    />
  );
}
