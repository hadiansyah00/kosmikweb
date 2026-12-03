export interface ParallaxLayerParams {
  speedX: number;
  speedY: number;
  speedZ: number;
  rotation: number;
  distance: number;
}

export interface ParallaxInput {
  pointerX: number;
  pointerY: number;
  viewportWidth: number;
  viewportHeight: number;
  elementCenterX: number;
  enabled: boolean;
}

export interface ParallaxResult {
  translateX: number;
  translateY: number;
  translateZ: number;
  rotateY: number;
  cssTransform: string;
}

export type HeroScrollLayerId =
  | 'bg'
  | 'grid'
  | 'text'
  | 'ridge'
  | 'butterflyLeft'
  | 'butterflyCenter'
  | 'butterflyRight'
  | 'dust';

export interface ScrollLayerKeyframe {
  xPercent: number;
  yPercent: number;
  scale: number;
  opacity: number;
}

export const SCROLL_LAYER_TARGETS: Record<HeroScrollLayerId, ScrollLayerKeyframe> = {
  bg: { xPercent: 0, yPercent: -6, scale: 1.14, opacity: 1 },
  grid: { xPercent: 0, yPercent: -10, scale: 1.06, opacity: 0.25 },
  text: { xPercent: 0, yPercent: 48, scale: 0.88, opacity: 0.1 },
  ridge: { xPercent: 0, yPercent: -20, scale: 1.09, opacity: 1 },
  butterflyLeft: { xPercent: -35, yPercent: -48, scale: 1.22, opacity: 0.45 },
  butterflyCenter: { xPercent: 12, yPercent: -58, scale: 1.2, opacity: 0.85 },
  butterflyRight: { xPercent: 38, yPercent: -44, scale: 1.24, opacity: 0.45 },
  dust: { xPercent: 0, yPercent: -36, scale: 1.18, opacity: 0.7 },
};

export function clampValue(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Memetakan progres scroll Hero (0..1) menjadi pergeseran X/Y, skala, dan opasitas
 * tiap lapisan kedalaman agar tipografi turun ke balik kontur depan secara sinematik.
 */
export function computeScrollLayerState(
  progress: number,
  layerId: HeroScrollLayerId
): ScrollLayerKeyframe {
  const t = clampValue(progress, 0, 1);
  const target = SCROLL_LAYER_TARGETS[layerId];

  return {
    xPercent: Number((target.xPercent * t).toFixed(2)),
    yPercent: Number((target.yPercent * t).toFixed(2)),
    scale: Number((1 + (target.scale - 1) * t).toFixed(4)),
    opacity: Number((1 + (target.opacity - 1) * t).toFixed(4)),
  };
}

/**
 * Menghitung posisi Z kamera Three.js saat pengguna menggulir panggung Hero
 * agar terasa meluncur maju menembus medan bintang.
 */
export function computeCameraScrollZ(progress: number, baseZ = 38, zoomDelta = 16): number {
  const t = clampValue(progress, 0, 1);
  return Number((baseZ - zoomDelta * t).toFixed(3));
}

/**
 * Memformat jam lokal Jakarta (WIB / Asia/Jakarta) untuk bilah telemetri bawah Hero.
 */
export function formatJakartaClock(date: Date): string {
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
  return `${formatted} WIB`;
}

/**
 * Memproyeksikan koordinat klik ternormalisasi (-1..1) ke bidang z=0 di ruang 3D kamera perspektif.
 */
export function computeClickWorldPoint(
  normX: number,
  normY: number,
  aspect: number,
  fovDeg = 60,
  cameraZ = 38
): { x: number; y: number } {
  const safeAspect = aspect > 0 ? aspect : 16 / 9;
  const halfHeight = Math.tan((fovDeg * Math.PI) / 360) * cameraZ;
  const halfWidth = halfHeight * safeAspect;
  return {
    x: Number((clampValue(normX, -1, 1) * halfWidth).toFixed(3)),
    y: Number((clampValue(normY, -1, 1) * halfHeight).toFixed(3)),
  };
}

/**
 * Mengintegrasikan impuls pegas teredam untuk efek pantulan kamera dan cincin 3D saat diklik.
 */
export function stepSpringImpulse(
  value: number,
  velocity: number,
  dt: number,
  stiffness = 48,
  damping = 9
): { value: number; velocity: number } {
  const safeDt = clampValue(dt, 0, 0.05);
  const accel = -stiffness * value - damping * velocity;
  const nextVelocity = velocity + accel * safeDt;
  const nextValue = value + nextVelocity * safeDt;
  return {
    value: Math.abs(nextValue) < 0.0005 && Math.abs(nextVelocity) < 0.0005 ? 0 : nextValue,
    velocity: Math.abs(nextValue) < 0.0005 && Math.abs(nextVelocity) < 0.0005 ? 0 : nextVelocity,
  };
}

/**
 * Menghitung transformasi 4-sumbu (X, Y, Z, rotateY) berdasarkan posisi kursor
 * dari tengah layar mengikuti formula perspektif 1850px.
 */
export function computeParallaxTransform(
  input: ParallaxInput,
  layer: ParallaxLayerParams
): ParallaxResult {
  if (!input.enabled || input.viewportWidth <= 0 || input.viewportHeight <= 0) {
    return {
      translateX: 0,
      translateY: 0,
      translateZ: 0,
      rotateY: 0,
      cssTransform:
        'perspective(1850px) translateZ(0px) rotateY(0deg) translateX(0px) translateY(0px)',
    };
  }

  const xValue = clampValue(
    input.pointerX - input.viewportWidth / 2,
    -input.viewportWidth / 2,
    input.viewportWidth / 2
  );
  const yValue = clampValue(
    input.pointerY - input.viewportHeight / 2,
    -input.viewportHeight / 2,
    input.viewportHeight / 2
  );

  const isInLeft = input.elementCenterX < input.viewportWidth / 2 ? 1 : -1;
  const zRaw = (input.pointerX - input.elementCenterX) * isInLeft * 0.14;
  const translateZ = Number((zRaw * layer.speedZ).toFixed(2));

  const rotateDegree = (xValue / (input.viewportWidth / 2)) * 16;
  const rotateY = Number((rotateDegree * layer.rotation).toFixed(3));

  const translateX = Number((-xValue * layer.speedX).toFixed(2));
  const translateY = Number((yValue * layer.speedY).toFixed(2));

  const cssTransform = `perspective(1850px) translateZ(${translateZ}px) rotateY(${rotateY}deg) translateX(${translateX}px) translateY(${translateY}px)`;

  return {
    translateX,
    translateY,
    translateZ,
    rotateY,
    cssTransform,
  };
}
