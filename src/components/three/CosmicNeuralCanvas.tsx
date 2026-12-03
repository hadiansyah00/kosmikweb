import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  computeCameraScrollZ,
  computeClickWorldPoint,
  stepSpringImpulse,
} from '../../utils/parallax';

export type CosmicAtmosphereMode = 'nebula' | 'solaris' | 'aurora';

export interface ThreeClickEvent {
  normX: number;
  normY: number;
  accent?: 'violet' | 'amber';
}

interface CosmicNeuralCanvasProps {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  scrollProgressRef: React.RefObject<number>;
  dragOrbitRef: React.RefObject<{ rotX: number; rotY: number }>;
  clickQueueRef: React.RefObject<ThreeClickEvent[]>;
  atmosphereRef?: React.RefObject<CosmicAtmosphereMode>;
}

const ATMOSPHERE_PALETTES: Record<
  CosmicAtmosphereMode,
  {
    hemiSky: THREE.Color;
    hemiGround: THREE.Color;
    keyLight: THREE.Color;
    rimLight: THREE.Color;
    outerRing: THREE.Color;
    outerEmissive: THREE.Color;
    innerRing: THREE.Color;
    innerEmissive: THREE.Color;
    halo: THREE.Color;
    core: THREE.Color;
    coreEmissive: THREE.Color;
    wire: THREE.Color;
    sat: THREE.Color;
    satEmissive: THREE.Color;
  }
> = {
  nebula: {
    hemiSky: new THREE.Color('#c4b5fd'),
    hemiGround: new THREE.Color('#1e1b4b'),
    keyLight: new THREE.Color('#fdba74'),
    rimLight: new THREE.Color('#8b5cf6'),
    outerRing: new THREE.Color('#a78bfa'),
    outerEmissive: new THREE.Color('#6d28d9'),
    innerRing: new THREE.Color('#fdba74'),
    innerEmissive: new THREE.Color('#ea580c'),
    halo: new THREE.Color('#c4b5fd'),
    core: new THREE.Color('#312e81'),
    coreEmissive: new THREE.Color('#5b21b6'),
    wire: new THREE.Color('#ddd6fe'),
    sat: new THREE.Color('#fed7aa'),
    satEmissive: new THREE.Color('#f97316'),
  },
  solaris: {
    hemiSky: new THREE.Color('#fde68a'),
    hemiGround: new THREE.Color('#431407'),
    keyLight: new THREE.Color('#fb923c'),
    rimLight: new THREE.Color('#f59e0b'),
    outerRing: new THREE.Color('#fbbf24'),
    outerEmissive: new THREE.Color('#b45309'),
    innerRing: new THREE.Color('#fda4af'),
    innerEmissive: new THREE.Color('#be123c'),
    halo: new THREE.Color('#fde68a'),
    core: new THREE.Color('#7c2d12'),
    coreEmissive: new THREE.Color('#ea580c'),
    wire: new THREE.Color('#fef3c7'),
    sat: new THREE.Color('#fef08a'),
    satEmissive: new THREE.Color('#f59e0b'),
  },
  aurora: {
    hemiSky: new THREE.Color('#99f6e4'),
    hemiGround: new THREE.Color('#083344'),
    keyLight: new THREE.Color('#38bdf8'),
    rimLight: new THREE.Color('#14b8a6'),
    outerRing: new THREE.Color('#5eead4'),
    outerEmissive: new THREE.Color('#0f766e'),
    innerRing: new THREE.Color('#7dd3fc'),
    innerEmissive: new THREE.Color('#0284c7'),
    halo: new THREE.Color('#bae6fd'),
    core: new THREE.Color('#134e4a'),
    coreEmissive: new THREE.Color('#0d9488'),
    wire: new THREE.Color('#ccfbf1'),
    sat: new THREE.Color('#bae6fd'),
    satEmissive: new THREE.Color('#38bdf8'),
  },
};

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createStarSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(221, 214, 254, 0.9)');
    grad.addColorStop(0.6, 'rgba(139, 92, 246, 0.35)');
    grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface ShockwaveRing {
  mesh: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
  age: number;
  active: boolean;
}

export default function CosmicNeuralCanvas({
  pointerRef,
  scrollProgressRef,
  dragOrbitRef,
  clickQueueRef,
  atmosphereRef,
}: CosmicNeuralCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 220);
    camera.position.z = 38;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    // Warm/cool 3D lighting contrast for the orbital astrolabe geometry
    const hemiLight = new THREE.HemisphereLight('#c4b5fd', '#1e1b4b', 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fdba74', 2.0);
    keyLight.position.set(18, 22, 26);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#8b5cf6', 1.6);
    rimLight.position.set(-20, -10, 14);
    scene.add(rimLight);

    const starTexture = createStarSpriteTexture();
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1) Multi-Part 3D Orbital Astrolabe & Neural Crystal Core (unmistakable 3D focal centerpiece)
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.set(0, 1.8, -6);
    rootGroup.add(astrolabeGroup);

    const outerRingGeo = new THREE.TorusGeometry(13.5, 0.14, 16, 84);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: '#a78bfa',
      emissive: '#6d28d9',
      emissiveIntensity: 0.75,
      roughness: 0.3,
      metalness: 0.25,
      transparent: true,
      opacity: 0.72,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.12;
    astrolabeGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(9.4, 0.1, 14, 72);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: '#fdba74',
      emissive: '#ea580c',
      emissiveIntensity: 0.65,
      roughness: 0.28,
      metalness: 0.22,
      transparent: true,
      opacity: 0.65,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.z = Math.PI * 0.18;
    astrolabeGroup.add(innerRing);

    const haloRingGeo = new THREE.TorusGeometry(17.2, 0.055, 12, 96);
    const haloRingMat = new THREE.MeshBasicMaterial({
      color: '#c4b5fd',
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });
    const haloRing = new THREE.Mesh(haloRingGeo, haloRingMat);
    haloRing.rotation.x = Math.PI * 0.44;
    astrolabeGroup.add(haloRing);

    // Central faceted 3D crystal & wireframe shell
    const coreGeo = new THREE.IcosahedronGeometry(4.2, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#312e81',
      emissive: '#5b21b6',
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.2,
      transparent: true,
      opacity: 0.34,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    astrolabeGroup.add(coreMesh);

    const wireEdgesGeo = new THREE.EdgesGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: '#ddd6fe',
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
    });
    const coreWireframe = new THREE.LineSegments(wireEdgesGeo, wireMat);
    coreMesh.add(coreWireframe);

    // 8 Orbiting Satellite Beacons attached around the outer orbital ring
    const satGeo = new THREE.OctahedronGeometry(0.42, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: '#fed7aa',
      emissive: '#f97316',
      emissiveIntensity: 0.9,
      roughness: 0.25,
      metalness: 0.2,
    });
    const satGroup = new THREE.Group();
    outerRing.add(satGroup);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const sat = new THREE.Mesh(satGeo, satMat);
      sat.position.set(Math.cos(angle) * 13.5, Math.sin(angle) * 13.5, 0);
      satGroup.add(sat);
    }

    // 2) 2,500 3D Star Particles
    const starCount = 2500;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#ddd6fe'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#fdba74'),
    ];

    let seed = 133742;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < starCount; i++) {
      const r = 14 + rand() * 58;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.35;
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.85;
      starPositions[i * 3 + 2] = (rand() - 0.5) * 65 - 8;

      const picked = palette[Math.floor(rand() * palette.length)];
      const brightness = 0.62 + rand() * 0.38;
      starColors[i * 3] = picked.r * brightness;
      starColors[i * 3 + 1] = picked.g * brightness;
      starColors[i * 3 + 2] = picked.b * brightness;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.52,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(starGeo, starMat);
    rootGroup.add(starField);

    // 3) AI Neural Constellation Nodes & Connecting Synaptic Lines
    const nodeCount = 52;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);
    const violet = new THREE.Color('#c4b5fd');
    const amber = new THREE.Color('#fb923c');

    for (let i = 0; i < nodeCount; i++) {
      nodePositions[i * 3] = (rand() - 0.5) * 52;
      nodePositions[i * 3 + 1] = (rand() - 0.5) * 28;
      nodePositions[i * 3 + 2] = (rand() - 0.5) * 20;

      const mix = i % 4 === 0 ? amber : violet;
      nodeColors[i * 3] = mix.r;
      nodeColors[i * 3 + 1] = mix.g;
      nodeColors[i * 3 + 2] = mix.b;
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const nodeMat = new THREE.PointsMaterial({
      size: 1.05,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const neuralNodes = new THREE.Points(nodeGeo, nodeMat);
    rootGroup.add(neuralNodes);

    const lineCoords: number[] = [];
    const lineColors: number[] = [];
    const maxDistSq = 12 * 12;

    for (let i = 0; i < nodeCount; i++) {
      const ix = nodePositions[i * 3];
      const iy = nodePositions[i * 3 + 1];
      const iz = nodePositions[i * 3 + 2];

      for (let j = i + 1; j < nodeCount; j++) {
        const dx = ix - nodePositions[j * 3];
        const dy = iy - nodePositions[j * 3 + 1];
        const dz = iz - nodePositions[j * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistSq) {
          lineCoords.push(
            ix,
            iy,
            iz,
            nodePositions[j * 3],
            nodePositions[j * 3 + 1],
            nodePositions[j * 3 + 2]
          );
          const fade = 1 - Math.sqrt(distSq) / 12;
          const r = 0.58 * fade + 0.18;
          const g = 0.42 * fade + 0.16;
          const b = 0.98 * fade + 0.25;
          lineColors.push(r, g, b, r, g, b);
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const neuralLines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(neuralLines);

    // 4) Pre-allocated Click 3D Shockwave Rings & Burst Spark Particles (Zero runtime GC)
    const shockwaveGeo = new THREE.TorusGeometry(1, 0.022, 12, 64);
    const shockwaves: ShockwaveRing[] = [];
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? '#fdba74' : '#c4b5fd',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(shockwaveGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      shockwaves.push({ mesh, age: 1, active: false });
    }
    let nextShockwaveIdx = 0;

    const burstCount = 72;
    const burstPositions = new Float32Array(burstCount * 3);
    const burstVelocities = new Float32Array(burstCount * 3);
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPositions, 3));
    const burstMat = new THREE.PointsMaterial({
      size: 0.9,
      map: starTexture,
      color: '#fdba74',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);
    let burstLife = 0;

    const spawnClickEffects = (evt: ThreeClickEvent) => {
      const worldPt = computeClickWorldPoint(
        evt.normX,
        evt.normY,
        camera.aspect,
        camera.fov,
        camera.position.z
      );

      const ring = shockwaves[nextShockwaveIdx % shockwaves.length];
      nextShockwaveIdx += 1;
      ring.active = true;
      ring.age = 0;
      ring.mesh.visible = true;
      ring.mesh.position.set(worldPt.x, worldPt.y, 0);
      ring.mesh.scale.setScalar(0.6);
      ring.mesh.material.color.set(evt.accent === 'amber' ? '#fb923c' : '#c4b5fd');
      ring.mesh.material.opacity = 0.95;

      // Launch radial 3D sparks from exact click position
      const posAttr = burstGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < burstCount; i++) {
        const angle = (i / burstCount) * Math.PI * 2 + (rand() - 0.5) * 0.25;
        const speed = 7 + rand() * 14;
        const zSpeed = (rand() - 0.5) * 10;
        burstPositions[i * 3] = worldPt.x;
        burstPositions[i * 3 + 1] = worldPt.y;
        burstPositions[i * 3 + 2] = 0;

        burstVelocities[i * 3] = Math.cos(angle) * speed;
        burstVelocities[i * 3 + 1] = Math.sin(angle) * speed;
        burstVelocities[i * 3 + 2] = zSpeed;
      }
      posAttr.needsUpdate = true;
      burstMat.color.set(evt.accent === 'amber' ? '#fdba74' : '#ddd6fe');
      burstLife = 1.0;

      // Add tactile 3D camera zoom pulse + astrolabe spin impulse
      camPulseVel += 22;
      spinKickVel += (evt.normX >= 0 ? 1 : -1) * 5.2;
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let currentRotX = 0;
    let currentRotY = 0;
    let currentCamZ = 38;
    let elapsedDrift = 0;
    let camPulseVal = 0;
    let camPulseVel = 0;
    let spinKickVal = 0;
    let spinKickVel = 0;

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 75);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 70);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Drain any pending click impulses
      const queue = clickQueueRef.current;
      if (queue && queue.length > 0) {
        while (queue.length > 0) {
          const evt = queue.shift();
          if (evt) spawnClickEffects(evt);
        }
      }

      if (!prefersReduced) {
        elapsedDrift += dt;
        const scrollP = scrollProgressRef.current ?? 0;
        const drag = dragOrbitRef.current ?? { rotX: 0, rotY: 0 };

        // Step spring impulses triggered by clicks
        const camSpring = stepSpringImpulse(camPulseVal, camPulseVel, dt, 42, 7.5);
        camPulseVal = camSpring.value;
        camPulseVel = camSpring.velocity;

        const spinSpring = stepSpringImpulse(spinKickVal, spinKickVel, dt, 18, 4.5);
        spinKickVal = spinSpring.value;
        spinKickVel = spinSpring.velocity;

        const targetX = (pointerRef.current?.y ?? 0) * 0.28 + scrollP * 0.16 + drag.rotX;
        const targetY =
          (pointerRef.current?.x ?? 0) * 0.36 + scrollP * 0.35 + drag.rotY + spinKickVal;
        const targetZ = computeCameraScrollZ(scrollP, 38, 16) - camPulseVal * 1.4;
        const alpha = 1 - Math.exp(-5.4 * dt);

        currentRotX += (targetX - currentRotX) * alpha;
        currentRotY += (targetY - currentRotY) * alpha;
        currentCamZ += (targetZ - currentCamZ) * alpha;

        rootGroup.rotation.x = currentRotX;
        rootGroup.rotation.y = currentRotY + elapsedDrift * 0.03;
        starField.rotation.z = elapsedDrift * 0.008 + scrollP * 0.18;

        // Smoothly transition 3D atmosphere colors when visual preset changes
        const targetMode = atmosphereRef?.current ?? 'nebula';
        const targetPal = ATMOSPHERE_PALETTES[targetMode];
        const colorLerp = Math.min(1, dt * 4.5);
        hemiLight.color.lerp(targetPal.hemiSky, colorLerp);
        hemiLight.groundColor.lerp(targetPal.hemiGround, colorLerp);
        keyLight.color.lerp(targetPal.keyLight, colorLerp);
        rimLight.color.lerp(targetPal.rimLight, colorLerp);
        outerRingMat.color.lerp(targetPal.outerRing, colorLerp);
        outerRingMat.emissive.lerp(targetPal.outerEmissive, colorLerp);
        innerRingMat.color.lerp(targetPal.innerRing, colorLerp);
        innerRingMat.emissive.lerp(targetPal.innerEmissive, colorLerp);
        haloRingMat.color.lerp(targetPal.halo, colorLerp);
        coreMat.color.lerp(targetPal.core, colorLerp);
        coreMat.emissive.lerp(targetPal.coreEmissive, colorLerp);
        wireMat.color.lerp(targetPal.wire, colorLerp);
        satMat.color.lerp(targetPal.sat, colorLerp);
        satMat.emissive.lerp(targetPal.satEmissive, colorLerp);

        // Animate multi-part 3D orbital astrolabe continuously + reactively
        outerRing.rotation.z = elapsedDrift * 0.28 + spinKickVal * 1.4;
        innerRing.rotation.y = -elapsedDrift * 0.42 - spinKickVal * 1.8;
        innerRing.rotation.x = -Math.PI * 0.28 + Math.sin(elapsedDrift * 0.7) * 0.18;
        haloRing.rotation.z = -elapsedDrift * 0.14;
        coreMesh.rotation.y = elapsedDrift * 0.35 + spinKickVal * 2.2;
        coreMesh.rotation.x = elapsedDrift * 0.22;
        const coreScale = 1 + camPulseVal * 0.18 + Math.sin(elapsedDrift * 1.8) * 0.03;
        coreMesh.scale.setScalar(coreScale);

        camera.position.z = currentCamZ;

        // Animate active 3D click shockwaves
        for (let i = 0; i < shockwaves.length; i++) {
          const sw = shockwaves[i];
          if (!sw.active) continue;
          sw.age += dt * 1.35;
          if (sw.age >= 1) {
            sw.active = false;
            sw.mesh.visible = false;
            sw.mesh.material.opacity = 0;
          } else {
            const easeOut = 1 - Math.pow(1 - sw.age, 3);
            sw.mesh.scale.setScalar(0.6 + easeOut * 13);
            sw.mesh.rotation.x = easeOut * 0.45;
            sw.mesh.rotation.y = easeOut * 0.35;
            sw.mesh.material.opacity = (1 - sw.age) * 0.62;
          }
        }

        // Animate radial click spark burst
        if (burstLife > 0) {
          burstLife = Math.max(0, burstLife - dt * 1.4);
          const posAttr = burstGeo.getAttribute('position') as THREE.BufferAttribute;
          for (let i = 0; i < burstCount; i++) {
            burstPositions[i * 3] += burstVelocities[i * 3] * dt;
            burstPositions[i * 3 + 1] += burstVelocities[i * 3 + 1] * dt;
            burstPositions[i * 3 + 2] += burstVelocities[i * 3 + 2] * dt;
            burstVelocities[i * 3] *= 0.96;
            burstVelocities[i * 3 + 1] *= 0.96;
            burstVelocities[i * 3 + 2] *= 0.96;
          }
          posAttr.needsUpdate = true;
          burstMat.opacity = burstLife * 0.95;
        }
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      if (!container || disposed) return;
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    };

    window.addEventListener('resize', handleResize);
    tick();

    return () => {
      disposed = true;
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      haloRingGeo.dispose();
      haloRingMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      wireEdgesGeo.dispose();
      wireMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      shockwaveGeo.dispose();
      shockwaves.forEach((s) => s.mesh.material.dispose());
      burstGeo.dispose();
      burstMat.dispose();
      starTexture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef, scrollProgressRef, dragOrbitRef, clickQueueRef, atmosphereRef]);

  return (
    <div
      ref={mountRef}
      data-testid="cosmic-neural-canvas"
      className="h-full w-full"
    />
  );
}
