import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock, MapPin, Sparkles } from 'lucide-react';
import { HERO_ASSETS } from '../../data/projects';
import {
  computeParallaxTransform,
  formatJakartaClock,
  SCROLL_LAYER_TARGETS,
  type ParallaxLayerParams,
} from '../../utils/parallax';
import type { CosmicAtmosphereMode, ThreeClickEvent } from './CosmicNeuralCanvas';
import ForegroundRidgeCanvas from './ForegroundRidgeCanvas';
import MonarchButterfly from './MonarchButterfly';

gsap.registerPlugin(ScrollTrigger);

const CosmicNeuralCanvas = lazy(() => import('./CosmicNeuralCanvas'));

const ATMOSPHERE_MODES: { id: CosmicAtmosphereMode; label: string; dotClass: string }[] = [
  { id: 'nebula', label: 'Nebula', dotClass: 'bg-violet-400' },
  { id: 'solaris', label: 'Solaris', dotClass: 'bg-amber-400' },
  { id: 'aurora', label: 'Aurora', dotClass: 'bg-teal-300' },
];

const ATMOSPHERE_OVERLAYS: Record<CosmicAtmosphereMode, string> = {
  nebula: 'from-violet-950/20 via-transparent to-[#030712]/40',
  solaris: 'from-amber-900/35 via-orange-950/20 to-[#030712]/45',
  aurora: 'from-teal-950/40 via-cyan-950/20 to-[#030712]/45',
};

const LAYER_CONFIGS: Record<string, ParallaxLayerParams> = {
  bg: { speedX: 0.035, speedY: 0.035, speedZ: 0, rotation: 0, distance: -150 },
  grid: { speedX: 0.055, speedY: 0.045, speedZ: 0.12, rotation: 0.18, distance: 120 },
  text: { speedX: 0.075, speedY: 0.06, speedZ: 0.16, rotation: 0.24, distance: 0 },
  ridge: { speedX: 0.13, speedY: 0.095, speedZ: 0.34, rotation: 0.42, distance: 520 },
  butterflyLeft: { speedX: 0.22, speedY: 0.18, speedZ: 0.55, rotation: 0.9, distance: 720 },
  butterflyCenter: { speedX: 0.18, speedY: 0.15, speedZ: 0.48, rotation: 0.78, distance: 660 },
  butterflyRight: { speedX: 0.24, speedY: 0.19, speedZ: 0.6, rotation: 0.95, distance: 760 },
  dust: { speedX: 0.26, speedY: 0.21, speedZ: 0.65, rotation: 1.1, distance: 850 },
};

interface ClickRipple {
  id: number;
  x: number;
  y: number;
  accent: 'violet' | 'amber';
}

export default function GalaxyParallaxHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerNormalizedRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const dragOrbitRef = useRef({ rotX: 0, rotY: 0 });
  const dragStateRef = useRef({ active: false, lastX: 0, lastY: 0, moved: false });
  const clickQueueRef = useRef<ThreeClickEvent[]>([]);
  const atmosphereRef = useRef<CosmicAtmosphereMode>('nebula');
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const rippleCounterRef = useRef(0);

  const [atmosphere, setAtmosphere] = useState<CosmicAtmosphereMode>('nebula');
  const [bgFailed, setBgFailed] = useState(false);
  const [activeOffset, setActiveOffset] = useState({ x: 0, y: 0 });
  const [clickCount, setClickCount] = useState(0);
  const [lastInteraction, setLastInteraction] = useState('idle');
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const [clockLabel, setClockLabel] = useState(() => formatJakartaClock(new Date()));

  const handleAtmosphereChange = (nextMode: CosmicAtmosphereMode) => {
    atmosphereRef.current = nextMode;
    setAtmosphere(nextMode);
    setLastInteraction(`atmosphere-${nextMode}`);
    clickQueueRef.current.push({
      normX: 0,
      normY: 0.08,
      accent: nextMode === 'solaris' ? 'amber' : 'violet',
    });
  };

  // Live Jakarta clock updated every 30s
  useEffect(() => {
    const updateClock = () => setClockLabel(formatJakartaClock(new Date()));
    const intervalId = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(intervalId);
  }, []);

  // 1) GSAP Opening Reveal + Pinned ScrollTrigger Layer Separation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      scrollProgressRef.current = 0;
      section.setAttribute('data-scroll-progress', '0');
      return;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Phase A: Dramatic Opening Depth Reveal (power3.out)
      const revealTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timelineRef.current = revealTl;

      revealTl
        .from(
          '[data-reveal="bg"]',
          { scale: 1.12, opacity: 0.35, duration: 1.25, clearProps: 'scale,opacity' },
          0
        )
        .from(
          '[data-reveal="grid"]',
          { opacity: 0, duration: 1.0, clearProps: 'opacity' },
          0.08
        )
        .from(
          '[data-reveal="text"]',
          { y: 72, opacity: 0, duration: 1.1, clearProps: 'y,opacity' },
          0.14
        )
        .from(
          '[data-reveal="ridge"]',
          { y: 130, opacity: 0, duration: 1.25, clearProps: 'y,opacity' },
          0.2
        )
        .from(
          '[data-reveal="butterfly"]',
          {
            y: 60,
            scale: 0.82,
            opacity: 0,
            duration: 1.1,
            stagger: 0.08,
            clearProps: 'y,scale,opacity',
          },
          0.28
        )
        .from(
          '[data-reveal="cta"]',
          { y: 24, opacity: 0, duration: 0.85, clearProps: 'y,opacity' },
          0.4
        );

      const attachScrollTimeline = (usePin: boolean) => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: usePin ? '+=100%' : 'bottom top',
            scrub: 0.85,
            pin: usePin,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              scrollProgressRef.current = self.progress;
              section.setAttribute('data-scroll-progress', self.progress.toFixed(2));
            },
          },
        });

        scrollTl
          .to(
            '[data-scroll-layer="bg"]',
            {
              yPercent: SCROLL_LAYER_TARGETS.bg.yPercent,
              scale: SCROLL_LAYER_TARGETS.bg.scale,
              ease: 'none',
            },
            0
          )
          .to(
            '[data-scroll-layer="grid"]',
            {
              yPercent: SCROLL_LAYER_TARGETS.grid.yPercent,
              scale: SCROLL_LAYER_TARGETS.grid.scale,
              opacity: SCROLL_LAYER_TARGETS.grid.opacity,
              ease: 'none',
            },
            0
          )
          .to(
            '[data-scroll-layer="text"]',
            {
              yPercent: SCROLL_LAYER_TARGETS.text.yPercent,
              scale: SCROLL_LAYER_TARGETS.text.scale,
              opacity: SCROLL_LAYER_TARGETS.text.opacity,
              ease: 'none',
            },
            0
          )
          .to(
            '[data-scroll-layer="ridge"]',
            {
              yPercent: SCROLL_LAYER_TARGETS.ridge.yPercent,
              scale: SCROLL_LAYER_TARGETS.ridge.scale,
              ease: 'none',
            },
            0
          )
          .to(
            '[data-scroll-layer="butterflyLeft"]',
            {
              xPercent: SCROLL_LAYER_TARGETS.butterflyLeft.xPercent,
              yPercent: SCROLL_LAYER_TARGETS.butterflyLeft.yPercent,
              scale: SCROLL_LAYER_TARGETS.butterflyLeft.scale,
              opacity: SCROLL_LAYER_TARGETS.butterflyLeft.opacity,
              ease: 'none',
            },
            0
          )
          .to(
            '[data-scroll-layer="butterflyCenter"]',
            {
              xPercent: SCROLL_LAYER_TARGETS.butterflyCenter.xPercent,
              yPercent: SCROLL_LAYER_TARGETS.butterflyCenter.yPercent,
              scale: SCROLL_LAYER_TARGETS.butterflyCenter.scale,
              opacity: SCROLL_LAYER_TARGETS.butterflyCenter.opacity,
              ease: 'none',
            },
            0
          )
          .to(
            '[data-scroll-layer="butterflyRight"]',
            {
              xPercent: SCROLL_LAYER_TARGETS.butterflyRight.xPercent,
              yPercent: SCROLL_LAYER_TARGETS.butterflyRight.yPercent,
              scale: SCROLL_LAYER_TARGETS.butterflyRight.scale,
              opacity: SCROLL_LAYER_TARGETS.butterflyRight.opacity,
              ease: 'none',
            },
            0
          )
          .to(
            '[data-scroll-layer="dust"]',
            {
              yPercent: SCROLL_LAYER_TARGETS.dust.yPercent,
              scale: SCROLL_LAYER_TARGETS.dust.scale,
              opacity: SCROLL_LAYER_TARGETS.dust.opacity,
              ease: 'none',
            },
            0
          );
      };

      mm.add('(min-width: 1024px)', () => {
        attachScrollTimeline(true);
      });

      mm.add('(max-width: 1023px)', () => {
        attachScrollTimeline(false);
      });
    }, section);

    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      scrollProgressRef.current = 0;
      mm.revert();
      ctx.revert();
    };
  }, []);

  // 2) Full 4-Axis Pointer Parallax + Pointer Drag-to-Orbit for 3D WebGL
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const applyParallaxAt = (clientX: number, clientY: number) => {
      const rect = section.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const pointerX = clientX - rect.left;
      const pointerY = clientY - rect.top;

      const normX = Math.max(-1, Math.min(1, (pointerX - rect.width / 2) / (rect.width / 2)));
      const normY = Math.max(-1, Math.min(1, (pointerY - rect.height / 2) / (rect.height / 2)));
      pointerNormalizedRef.current = { x: normX, y: normY };

      const layers = section.querySelectorAll<HTMLElement>('[data-parallax-layer]');
      layers.forEach((el) => {
        const key = el.dataset.parallaxLayer ?? '';
        const config = LAYER_CONFIGS[key];
        if (!config) return;

        const elRect = el.getBoundingClientRect();
        const elCenterX = elRect.left - rect.left + elRect.width / 2;

        const transform = computeParallaxTransform(
          {
            pointerX,
            pointerY,
            viewportWidth: rect.width,
            viewportHeight: rect.height,
            elementCenterX: elCenterX,
            enabled: true,
          },
          config
        );

        el.style.transform = transform.cssTransform;
      });

      setActiveOffset({
        x: Math.round(normX * 100),
        y: Math.round(normY * 100),
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (dragStateRef.current.active) {
        const dx = event.clientX - dragStateRef.current.lastX;
        const dy = event.clientY - dragStateRef.current.lastY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          dragStateRef.current.moved = true;
        }
        dragStateRef.current.lastX = event.clientX;
        dragStateRef.current.lastY = event.clientY;
        dragOrbitRef.current.rotY += dx * 0.008;
        dragOrbitRef.current.rotX = Math.max(
          -0.9,
          Math.min(0.9, dragOrbitRef.current.rotX + dy * 0.006)
        );
        setLastInteraction('drag-orbit');
      }

      if (timelineRef.current && timelineRef.current.isActive()) {
        return;
      }

      applyParallaxAt(event.clientX, event.clientY);
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('a, button')) return;
      dragStateRef.current = {
        active: true,
        lastX: event.clientX,
        lastY: event.clientY,
        moved: false,
      };
    };

    const handlePointerUp = () => {
      dragStateRef.current.active = false;
    };

    const handlePointerLeave = () => {
      dragStateRef.current.active = false;
      pointerNormalizedRef.current = { x: 0, y: 0 };
      setActiveOffset({ x: 0, y: 0 });
      const layers = section.querySelectorAll<HTMLElement>('[data-parallax-layer]');
      layers.forEach((el) => {
        el.style.transform =
          'perspective(1850px) translateZ(0px) rotateY(0deg) translateX(0px) translateY(0px)';
      });
    };

    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    section.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      section.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  // Spawn an optical click ripple + push a 3D WebGL shockwave + subtle depth recoil
  const triggerStagePulse = (
    clientX: number,
    clientY: number,
    accent: 'violet' | 'amber',
    interactionLabel: string
  ) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const normX = (localX / rect.width) * 2 - 1;
    const normY = -((localY / rect.height) * 2 - 1);

    clickQueueRef.current.push({ normX, normY, accent });

    const id = ++rippleCounterRef.current;
    setRipples((prev) => [...prev.slice(-3), { id, x: localX, y: localY, accent }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 780);

    setClickCount((c) => c + 1);
    setLastInteraction(interactionLabel);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      const headline = section.querySelector<HTMLElement>('[data-pulse-target="headline"]');
      if (headline) {
        gsap.fromTo(
          headline,
          { scale: 1.035, filter: 'brightness(1.22)' },
          { scale: 1, filter: 'brightness(1)', duration: 0.55, ease: 'power3.out', overwrite: 'auto' }
        );
      }
    }
  };

  const handleHeroStageClick = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a, button')) return;
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    triggerStagePulse(event.clientX, event.clientY, 'violet', 'stage-click');
  };

  const handleButterflyClick = (
    variant: 'left' | 'center' | 'right',
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
    const btn = event.currentTarget;
    const rect = btn.getBoundingClientRect();
    triggerStagePulse(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      'amber',
      `butterfly-${variant}`
    );

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const xFlight = variant === 'left' ? 75 : variant === 'right' ? -75 : 45;
    gsap.killTweensOf(btn);
    const tl = gsap.timeline();
    tl.to(btn, {
      x: xFlight,
      y: -95,
      scale: 1.24,
      rotation: variant === 'right' ? -24 : 24,
      duration: 0.42,
      ease: 'power2.out',
    }).to(btn, {
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.85,
      ease: 'elastic.out(1, 0.55)',
    });
  };

  return (
    <section
      ref={sectionRef}
      onClick={handleHeroStageClick}
      data-testid="galaxy-parallax-hero"
      data-parallax-offset={`${activeOffset.x},${activeOffset.y}`}
      data-scroll-progress="0"
      data-click-count={String(clickCount)}
      data-last-interaction={lastInteraction}
      aria-label="Hero Paralaks 3D Interaktif Kosmika Labs"
      className="relative h-screen min-h-[700px] max-h-[980px] w-full cursor-grab overflow-hidden bg-[#04030e] pt-16 active:cursor-grabbing"
    >
      {/* Z-1: Deep Royal Violet-Obsidian Atmospheric Bokeh Backdrop */}
      <div
        data-scroll-layer="bg"
        className="pointer-events-none absolute -inset-12 z-[1]"
      >
        <div
          data-parallax-layer="bg"
          data-reveal="bg"
          className="parallax-layer h-full w-full"
        >
          {!bgFailed ? (
            <img
              src={HERO_ASSETS.luminaVioletBackdrop}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setBgFailed(true)}
              className="h-full w-full object-cover opacity-85"
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-[radial-gradient(ellipse_at_50%_45%,#050412_25%,#2e1065_72%,#5b21b6_100%)]"
            />
          )}
        </div>
      </div>

      {/* Z-2: Dynamic Atmospheric Color Grade responding to 3D Visual Mode */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b transition-colors duration-700 ${ATMOSPHERE_OVERLAYS[atmosphere]}`}
      />

      {/* Z-3: Architectural Hairline Grid Frame (Transparent center so 3D WebGL shines clearly) */}
      <div
        data-scroll-layer="grid"
        className="pointer-events-none absolute inset-x-4 top-20 bottom-14 z-[3] mx-auto max-w-[1280px] sm:inset-x-8 lg:inset-x-10"
      >
        <div
          data-parallax-layer="grid"
          data-reveal="grid"
          className="parallax-layer relative h-full w-full border border-violet-200/14 bg-transparent"
        >
          <div className="absolute inset-y-0 left-1/4 w-px bg-violet-200/10" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-violet-200/10" />
          <div className="absolute inset-y-0 left-3/4 w-px bg-violet-200/10" />
          <div className="absolute inset-x-0 top-[14%] h-px bg-violet-200/10" />
          <div className="absolute inset-x-0 top-[62%] h-px bg-violet-200/8" />

          <svg
            viewBox="0 0 1200 180"
            className="h-28 w-full opacity-55"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <circle
              cx="230"
              cy="52"
              r="20"
              fill="none"
              stroke="rgba(196, 181, 253, 0.25)"
              strokeWidth="1.2"
            />
            <path
              d="M 540 0 L 600 68 L 660 0"
              fill="none"
              stroke="rgba(196, 181, 253, 0.2)"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      </div>

      {/* Z-4: Interactive Three.js 3D Orbital Astrolabe, 2,500 Stars & Click Shockwave Engine */}
      <div className="pointer-events-none absolute inset-0 z-[4]">
        <Suspense fallback={null}>
          <CosmicNeuralCanvas
            pointerRef={pointerNormalizedRef}
            scrollProgressRef={scrollProgressRef}
            dragOrbitRef={dragOrbitRef}
            clickQueueRef={clickQueueRef}
            atmosphereRef={atmosphereRef}
          />
        </Suspense>
      </div>

      {/* Z-5: Monumental Full-Bleed Condensed Display Wordmark (Sandwiched Behind Foreground Ridge!) */}
      <div
        data-scroll-layer="text"
        className="pointer-events-none absolute inset-x-0 top-[19%] sm:top-[16%] lg:top-[15%] z-[5] mx-auto flex max-w-[1280px] flex-col items-center px-6 text-center"
      >
        <div
          data-parallax-layer="text"
          data-reveal="text"
          className="parallax-layer flex w-full flex-col items-center"
        >
          <p className="mb-2 text-xs font-medium tracking-[0.22em] text-violet-200/90 uppercase sm:mb-3">
            Studio Rekayasa AI &amp; Sistem Orbital
          </p>

          <h1
            data-pulse-target="headline"
            className="w-full select-none font-display text-[clamp(5.2rem,20.5vw,18.5rem)] font-extrabold leading-[0.82] tracking-[-0.02em] text-transparent bg-clip-text bg-gradient-to-b from-white via-indigo-100 to-indigo-400/20 drop-shadow-[0_14px_40px_rgba(76,29,149,0.55)]"
            style={{ textWrap: 'nowrap' }}
          >
            KOSMIKA
          </h1>
        </div>
      </div>

      {/* Z-6: Foreground Sculptural Bioluminescent Mossy Arch */}
      <div
        data-scroll-layer="ridge"
        className="pointer-events-none absolute inset-x-[-6%] -bottom-[5%] z-[6] h-[68%] sm:h-[72%] lg:h-[76%]"
      >
        <div
          data-parallax-layer="ridge"
          data-reveal="ridge"
          className="parallax-layer h-full w-full"
        >
          <ForegroundRidgeCanvas />
        </div>
      </div>

      {/* Z-7A: Interactive Clickable Butterfly Left */}
      <div
        data-scroll-layer="butterflyLeft"
        className="pointer-events-none absolute left-[3%] top-[10%] z-[7] h-20 w-24 sm:left-[6%] sm:top-[11%] sm:h-28 sm:w-32 lg:left-[7%] lg:top-[12%] lg:h-32 lg:w-36"
      >
        <div
          data-parallax-layer="butterflyLeft"
          data-reveal="butterfly"
          className="parallax-layer h-full w-full"
        >
          <button
            type="button"
            onClick={(e) => handleButterflyClick('left', e)}
            aria-label="Terbangkan kupu-kupu kiri"
            className="pointer-events-auto h-full w-full cursor-pointer rounded-full bg-transparent p-0 transition-transform duration-150 hover:scale-110 active:scale-90 focus-visible:outline-2 focus-visible:outline-amber-300"
          >
            <MonarchButterfly variant="left" className="h-full w-full" />
          </button>
        </div>
      </div>

      {/* Z-7B: Interactive Clickable Butterfly Center */}
      <div
        data-scroll-layer="butterflyCenter"
        className="pointer-events-none absolute left-[34%] top-[41%] z-[7] h-24 w-28 sm:left-[37%] sm:top-[39%] sm:h-36 sm:w-40 lg:left-[36%] lg:top-[38%] lg:h-44 lg:w-48"
      >
        <div
          data-parallax-layer="butterflyCenter"
          data-reveal="butterfly"
          className="parallax-layer h-full w-full"
        >
          <button
            type="button"
            onClick={(e) => handleButterflyClick('center', e)}
            aria-label="Terbangkan kupu-kupu tengah"
            className="pointer-events-auto h-full w-full cursor-pointer rounded-full bg-transparent p-0 transition-transform duration-150 hover:scale-110 active:scale-90 focus-visible:outline-2 focus-visible:outline-amber-300"
          >
            <MonarchButterfly variant="center" className="h-full w-full" />
          </button>
        </div>
      </div>

      {/* Z-7C: Interactive Clickable Butterfly Right */}
      <div
        data-scroll-layer="butterflyRight"
        className="pointer-events-none absolute right-[3%] top-[9%] z-[7] h-24 w-28 sm:right-[5%] sm:top-[10%] sm:h-32 sm:w-36 lg:right-[6%] lg:top-[11%] lg:h-40 lg:w-44"
      >
        <div
          data-parallax-layer="butterflyRight"
          data-reveal="butterfly"
          className="parallax-layer h-full w-full"
        >
          <button
            type="button"
            onClick={(e) => handleButterflyClick('right', e)}
            aria-label="Terbangkan kupu-kupu kanan"
            className="pointer-events-auto h-full w-full cursor-pointer rounded-full bg-transparent p-0 transition-transform duration-150 hover:scale-110 active:scale-90 focus-visible:outline-2 focus-visible:outline-amber-300"
          >
            <MonarchButterfly variant="right" className="h-full w-full" />
          </button>
        </div>
      </div>

      {/* Z-8: Foreground Floating Cosmic Dust & Click Optical Shockwave Ripples */}
      <div
        data-scroll-layer="dust"
        className="pointer-events-none absolute -inset-10 z-[8]"
      >
        <div
          data-parallax-layer="dust"
          className="parallax-layer h-full w-full"
        >
          <svg viewBox="0 0 1440 900" className="h-full w-full opacity-65" aria-hidden="true">
            <g fill="#ddd6fe">
              <circle cx="130" cy="210" r="2.1" opacity="0.65" />
              <circle cx="290" cy="640" r="2.6" opacity="0.45" />
              <circle cx="520" cy="145" r="1.7" opacity="0.55" />
              <circle cx="1310" cy="260" r="2.3" opacity="0.6" />
              <circle cx="1180" cy="710" r="2.2" opacity="0.5" />
              <circle cx="880" cy="150" r="1.8" opacity="0.45" />
            </g>
            <g fill="#fdba74">
              <circle cx="220" cy="760" r="3.4" opacity="0.42" />
              <circle cx="1290" cy="680" r="3.1" opacity="0.48" />
              <circle cx="710" cy="785" r="2.5" opacity="0.38" />
            </g>
          </svg>
        </div>
      </div>

      {/* Optical Click Ripple Overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[8] overflow-hidden">
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className={`click-ripple-ring absolute rounded-full border-2 ${
              ripple.accent === 'amber'
                ? 'border-amber-300/90 shadow-[0_0_28px_rgba(251,146,60,0.65)]'
                : 'border-violet-300/90 shadow-[0_0_28px_rgba(167,139,250,0.65)]'
            }`}
            style={{ left: ripple.x, top: ripple.y }}
          />
        ))}
      </div>

      {/* Z-9A: Centered Interactive Studio Proposition + Primary CTA */}
      <div
        data-reveal="cta"
        className="absolute inset-x-0 bottom-14 z-[9] mx-auto flex max-w-[680px] flex-col items-center px-5 text-center sm:bottom-18"
      >
        <div className="rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(3,7,18,0.86)_0%,rgba(3,7,18,0.64)_62%,rgba(3,7,18,0)_100%)] px-6 py-4">
          <p className="max-w-lg text-sm leading-relaxed text-slate-100 drop-shadow-[0_2px_10px_rgba(3,7,18,0.95)] sm:text-[15px]">
            Merancang sistem kecerdasan buatan, arsitektur Rust berkinerja tinggi, dan antarmuka
            visual interaktif untuk era komputasi modern.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_8px_28px_rgba(251,191,36,0.22)] transition-all duration-150 hover:scale-[1.03] hover:bg-amber-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0"
            >
              <span>Jelajahi Studi Kasus</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/education"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-100 underline-offset-4 transition-all duration-150 hover:text-amber-300 hover:underline active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 whitespace-nowrap shrink-0"
            >
              <span>Akses Materi Edukasi</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Z-10A: Interactive 3D Atmosphere Mode Switcher HUD */}
      <div
        className="absolute left-1/2 top-20 z-[10] hidden -translate-x-1/2 sm:flex"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          role="group"
          aria-label="Pilih atmosfer visual 3D"
          className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-[#060916]/75 p-1 backdrop-blur-md"
        >
          <span className="inline-flex items-center gap-1.5 px-2.5 font-mono text-[10px] tracking-wider text-slate-400 uppercase">
            <Sparkles className="h-3 w-3 text-amber-300" aria-hidden="true" />
            <span>3D Mood</span>
          </span>
          {ATMOSPHERE_MODES.map((mode) => {
            const active = atmosphere === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleAtmosphereChange(mode.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] transition-all duration-150 ${
                  active
                    ? 'bg-white/14 text-white shadow-sm'
                    : 'text-slate-400 hover:bg-white/6 hover:text-slate-200'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${mode.dotClass}`} aria-hidden="true" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Z-9B: Seamless Bottom Fade into Editorial #030712 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[8] h-32 bg-gradient-to-t from-[#030712] via-[#030712]/75 to-transparent"
      />

      {/* Z-10B: Bottom Editorial Telemetry Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-[10] mx-auto flex max-w-[1280px] items-center justify-between px-6 font-mono text-[11px] tabular-nums text-slate-300/80 sm:px-10 sm:text-xs">
        <span className="whitespace-nowrap">6°12&apos;31.7&quot;S · SERET ORBIT 3D</span>

        <div className="flex items-center gap-2.5 whitespace-nowrap">
          <span className="inline-flex items-center gap-1.5 text-white">
            <Clock className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>{clockLabel}</span>
          </span>
          <span aria-hidden="true" className="hidden text-slate-500 sm:inline">
            |
          </span>
          <span className="hidden items-center gap-1.5 text-slate-300/85 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>Jakarta, Indonesia</span>
          </span>
        </div>

        <span className="whitespace-nowrap">106°50&apos;44.2&quot;E</span>
      </div>
    </section>
  );
}
