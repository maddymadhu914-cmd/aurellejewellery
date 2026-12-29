import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import { usePageTransition } from './PageTransition';

gsap.registerPlugin(ScrollTrigger);

/* ==========================================================================
   LOCKED RING-TO-BOX ALIGNMENT CONSTANTS
   Measured from ring.png (887×887) and box-empty.png (1254×1254).
   ========================================================================== */

const RING_END_X_PERCENT = 49.2;
const RING_END_Y_PERCENT = 62.2;
const RING_END_SCALE_OF_BOX = 0.56;
const BOX_FRONT_CLIP_TOP_PERCENT = 65.4;

const RING_CONTENT_CENTER_X = 0.4994;
const RING_CONTENT_CENTER_Y = 0.5017;
const RING_CONTENT_WIDTH_FRACTION = 0.8771;
const BOX_VISIBLE_WIDTH_FRACTION = 0.6715;

const HERO_DATA = {
  wordmark: 'AURELLE',
  verticalTagline: 'Crafted in stillness, worn for generations',
  primaryCta: 'View Collections',
  primaryCtaHref: '/shop',
  ringImage: '/images/ring.png',
  ringImageAlt:
    'Front view of an 18k yellow gold ring with an oval emerald center stone and diamond halo',
};

const STORY_DATA = {
  eyebrow: 'The Atelier',
  headlineLines: [
    'Shaped by hand,',
    'guided by light,',
    'built to endure',
    'every chapter.',
  ],
  services: [
    { index: '01', title: 'Bespoke Ring Design' },
    { index: '02', title: 'Heirloom Restoration' },
    { index: '03', title: 'Private Gemstone Sourcing' },
    { index: '04', title: 'Hand Engraving & Finishing' },
    { index: '05', title: 'Lifetime Care & Polishing' },
  ],
  boxImage: '/images/box-empty.png',
  boxImageAlt: 'Open empty dark green velvet AURELLE ring box',
};

interface RingJourneyProps {
  lenisRef: React.RefObject<Lenis | null>;
}

const LOUPE_SIZE = 140;
const LOUPE_ZOOM = 1.8;

/**
 * Rich Velvet Burgundy (#2A0E14) Hero + Soft Pearl (#F7F4EF) Maison Ring Box.
 * Upright crisp ring with subtle vertical float, specular sheen, and 1.8x Jeweller's Loupe.
 */
export function RingJourney({ lenisRef: _lenisRef }: RingJourneyProps) {
  const { navigateTo } = usePageTransition();
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const stageRef = useRef<HTMLElement | null>(null);
  const heroPanelRef = useRef<HTMLDivElement | null>(null);
  const heroChromeRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLSpanElement | null>(null);
  const magneticCtaRef = useRef<HTMLAnchorElement | null>(null);
  const ringFlightRef = useRef<HTMLDivElement | null>(null);
  const ringIntroRef = useRef<HTMLDivElement | null>(null);
  const ringFloatRef = useRef<HTMLDivElement | null>(null);
  const ringSurfaceRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const loupeRef = useRef<HTMLDivElement | null>(null);
  const reflectionRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const boxSlotRef = useRef<HTMLDivElement | null>(null);
  const boxFrontOverlayRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const servicesRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Masked letter entrance for AURELLE (~1.2s total) + subtle infinite vertical float on ring
  useEffect(() => {
    if (reducedMotion) return;
    const ringIntro = ringIntroRef.current;
    const ringFloat = ringFloatRef.current;
    const heroChrome = heroChromeRef.current;
    if (!ringIntro || !heroChrome) return;

    const ctx = gsap.context(() => {
      const letters = heroChrome.querySelectorAll('[data-hero-letter]');
      if (letters.length > 0) {
        gsap.fromTo(
          letters,
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.06,
            ease: 'power4.out',
          }
        );
      }

      gsap.fromTo(
        ringIntro,
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          delay: 0.1,
          ease: 'power3.out',
        }
      );

      // Very subtle, smooth vertical float (y: -6px to 6px, infinite sine yoyo)
      if (ringFloat) {
        gsap.fromTo(
          ringFloat,
          { y: -6 },
          {
            y: 6,
            duration: 3.1,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          }
        );
      }

      gsap.fromTo(
        heroChrome.querySelectorAll('[data-hero-intro]'),
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.28,
          ease: 'power3.out',
        }
      );
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Specular light sheen sweep & circular 1.8x Jeweller's Loupe — desktop fine-pointer only
  useEffect(() => {
    if (reducedMotion) return;
    const surface = ringSurfaceRef.current;
    const sheen = sheenRef.current;
    const loupe = loupeRef.current;
    if (!surface || !loupe) return;

    const canHoverDesktop =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.matchMedia('(min-width: 1024px)').matches;

    if (!canHoverDesktop) {
      loupe.style.opacity = '0';
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (window.scrollY > window.innerHeight * 0.22) {
        loupe.style.opacity = '0';
        return;
      }

      const rect = surface.getBoundingClientRect();
      const px = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const py = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
      const rx = (px / rect.width) * 100;
      const ry = (py / rect.height) * 100;

      if (sheen) {
        sheen.style.setProperty('--sheen-x', `${rx}%`);
        sheen.style.setProperty('--sheen-y', `${ry}%`);
        sheen.style.opacity = '0.68';
      }

      loupe.style.opacity = '1';
      loupe.style.left = `${px - LOUPE_SIZE / 2}px`;
      loupe.style.top = `${py - LOUPE_SIZE / 2}px`;
      loupe.style.backgroundSize = `${rect.width * LOUPE_ZOOM}px ${rect.height * LOUPE_ZOOM}px`;
      loupe.style.backgroundPosition = `${-(px * LOUPE_ZOOM - LOUPE_SIZE / 2)}px ${-(py * LOUPE_ZOOM - LOUPE_SIZE / 2)}px`;
    };

    const onLeave = () => {
      loupe.style.opacity = '0';
      if (sheen) sheen.style.opacity = '0.28';
    };

    const onScrollHide = () => {
      if (window.scrollY > 30) {
        loupe.style.opacity = '0';
      }
    };

    surface.addEventListener('pointermove', onMove);
    surface.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScrollHide, { passive: true });
    return () => {
      surface.removeEventListener('pointermove', onMove);
      surface.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScrollHide);
    };
  }, [reducedMotion]);

  // Magnetic hover effect on VIEW COLLECTIONS CTA
  useEffect(() => {
    if (reducedMotion) return;
    const btn = magneticCtaRef.current;
    if (!btn) return;

    const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect();
      xTo((e.clientX - (rect.left + rect.width / 2)) * 0.22);
      yTo((e.clientY - (rect.top + rect.height / 2)) * 0.22);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    btn.addEventListener('pointermove', onMove);
    btn.addEventListener('pointerleave', onLeave);
    return () => {
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  // Main pinned Ring Journey timeline synced with ScrollTrigger + Lenis
  useEffect(() => {
    if (reducedMotion) return;

    const stage = stageRef.current;
    const heroPanel = heroPanelRef.current;
    const ringFlight = ringFlightRef.current;
    const reflection = reflectionRef.current;
    const glow = glowRef.current;
    const boxSlot = boxSlotRef.current;
    const boxFrontOverlay = boxFrontOverlayRef.current;
    const headline = headlineRef.current;
    const services = servicesRef.current;

    if (
      !stage ||
      !heroPanel ||
      !ringFlight ||
      !boxSlot ||
      !boxFrontOverlay ||
      !headline ||
      !services
    ) {
      return;
    }

    const syncFrontOverlayRect = () => {
      const stageRect = stage.getBoundingClientRect();
      const boxRect = boxSlot.getBoundingClientRect();
      boxFrontOverlay.style.left = `${boxRect.left - stageRect.left}px`;
      boxFrontOverlay.style.top = `${boxRect.top - stageRect.top}px`;
      boxFrontOverlay.style.width = `${boxRect.width}px`;
      boxFrontOverlay.style.height = `${boxRect.height}px`;
    };

    const computeTarget = () => {
      syncFrontOverlayRect();

      const stageRect = stage.getBoundingClientRect();
      const boxRect = boxSlot.getBoundingClientRect();

      const ringW = ringFlight.offsetWidth;
      const ringH = ringFlight.offsetHeight;
      const ringRestingLeft = stageRect.left + ringFlight.offsetLeft - ringW / 2;
      const ringRestingTop = stageRect.top + ringFlight.offsetTop - ringH / 2;

      const ringCenterX = ringRestingLeft + ringW * RING_CONTENT_CENTER_X;
      const ringCenterY = ringRestingTop + ringH * RING_CONTENT_CENTER_Y;

      const targetCenterX =
        boxRect.left + boxRect.width * (RING_END_X_PERCENT / 100);
      const targetCenterY =
        boxRect.top + boxRect.height * (RING_END_Y_PERCENT / 100);

      const visibleBoxWidth = boxRect.width * BOX_VISIBLE_WIDTH_FRACTION;
      const targetRingWidth = visibleBoxWidth * RING_END_SCALE_OF_BOX;
      const currentRingWidth = ringW * RING_CONTENT_WIDTH_FRACTION;

      return {
        x: targetCenterX - ringCenterX,
        y: targetCenterY - ringCenterY,
        scale: targetRingWidth / currentRingWidth,
      };
    };

    const mm = gsap.matchMedia();

    const setupTimeline = (scrollEndDistance: string) => {
      syncFrontOverlayRect();

      const headlineLines = gsap.utils.toArray<HTMLElement>(
        '[data-fill-line]',
        headline
      );
      const serviceItems = gsap.utils.toArray<HTMLElement>(
        '[data-service-item]',
        services
      );

      gsap.set(ringFlight, {
        transformOrigin: `${RING_CONTENT_CENTER_X * 100}% ${RING_CONTENT_CENTER_Y * 100}%`,
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
      });

      gsap.set(boxFrontOverlay, { opacity: 0 });
      gsap.set(headlineLines, { '--fill': '0%' });

      const serviceDividers = gsap.utils.toArray<HTMLElement>(
        '[data-service-divider]',
        services
      );
      gsap.set(serviceItems, { opacity: 0.18, y: 14 });
      gsap.set(serviceDividers, { scaleX: 0, transformOrigin: 'left center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: scrollEndDistance,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            syncFrontOverlayRect();
          },
        },
      });

      if (reflection) {
        tl.to(reflection, { opacity: 0, duration: 0.18, ease: 'power1.out' }, 0);
      }
      if (sheenRef.current) {
        tl.to(sheenRef.current, { opacity: 0, duration: 0.18 }, 0);
      }
      if (glow) {
        tl.to(glow, { opacity: 0, duration: 0.32, ease: 'power1.out' }, 0.04);
      }

      if (wordmarkRef.current) {
        tl.to(
          wordmarkRef.current,
          { yPercent: -22, opacity: 0.2, duration: 0.52, ease: 'power1.inOut' },
          0
        );
      }

      tl.to(
        heroPanel,
        { yPercent: -100, duration: 0.56, ease: 'power2.inOut' },
        0
      );

      tl.to(
        boxFrontOverlay,
        { opacity: 1, duration: 0.14, ease: 'power1.out' },
        0.34
      );

      tl.to(
        ringFlight,
        {
          x: () => computeTarget().x,
          y: () => computeTarget().y,
          scale: () => computeTarget().scale,
          duration: 0.68,
          ease: 'power2.inOut',
        },
        0.04
      );

      headlineLines.forEach((line, index) => {
        tl.to(
          line,
          { '--fill': '100%', duration: 0.15, ease: 'power1.inOut' },
          0.28 + index * 0.09
        );
      });

      // Progressive scroll-scrubbed reveal for rows 01-05 (opacity 0.18 -> 1, y 14 -> 0, divider scaleX 0 -> 1)
      // Completes well before the end of the timeline so all 5 rows reach guaranteed full opacity: 1
      serviceItems.forEach((row, index) => {
        const at = 0.42 + index * 0.065;
        tl.to(
          row,
          { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' },
          at
        );
        const divider = serviceDividers[index];
        if (divider) {
          tl.to(
            divider,
            { scaleX: 1, duration: 0.14, ease: 'power2.out' },
            at
          );
        }
      });

      tl.to({}, { duration: 0.22 });
    };

    mm.add('(min-width: 1024px)', () => {
      setupTimeline('+=180%');
    });

    mm.add('(max-width: 1023px)', () => {
      setupTimeline('+=120%');
    });

    const onResize = () => syncFrontOverlayRect();
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      mm.revert();
    };
  }, [reducedMotion]);

  const handleViewCollections = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigateTo(HERO_DATA.primaryCtaHref);
  };

  const frontClipStyle = {
    clipPath: `inset(${BOX_FRONT_CLIP_TOP_PERCENT}% 0% 0% 0%)`,
    WebkitClipPath: `inset(${BOX_FRONT_CLIP_TOP_PERCENT}% 0% 0% 0%)`,
  };

  if (reducedMotion) {
    const staticRingWidthPercent =
      ((BOX_VISIBLE_WIDTH_FRACTION * RING_END_SCALE_OF_BOX) /
        RING_CONTENT_WIDTH_FRACTION) *
      100;

    return (
      <div id="top">
        <section
          className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-28 text-[#F7F4EF]"
          style={{
            backgroundColor: '#2A0E14',
            backgroundImage:
              'radial-gradient(circle at 50% 52%, rgba(212, 180, 122, 0.14) 0%, #2A0E14 62%)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-serif text-[clamp(4.4rem,16.5vw,15.5rem)] leading-none font-normal tracking-[0.14em] bg-gradient-to-b from-[#F0DBB0] via-[#D4B47A] to-[#8E6F3C] bg-clip-text text-transparent"
          >
            {HERO_DATA.wordmark}
          </span>

          <div className="relative -mt-[clamp(5.2rem,14vw,12rem)] flex w-[clamp(240px,30vw,390px)] flex-col items-center">
            <img
              src={HERO_DATA.ringImage}
              alt={HERO_DATA.ringImageAlt}
              className="relative z-10 aspect-square w-full object-contain drop-shadow-[0_24px_48px_rgba(20,5,8,0.52)]"
            />
          </div>

          <p className="pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 text-[10px] font-light uppercase tracking-[0.34em] text-[#F7F4EF]/65 [writing-mode:vertical-rl] md:block lg:right-14">
            {HERO_DATA.verticalTagline}
          </p>

          <a
            href={HERO_DATA.primaryCtaHref}
            onClick={handleViewCollections}
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-[#D4B47A] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F7F4EF] transition-colors duration-300 hover:bg-[#D4B47A] hover:text-[#2A0E14]"
          >
            {HERO_DATA.primaryCta}
          </a>
        </section>

        <section
          id="story"
          className="px-6 py-24 text-[#241A1C] md:px-12 lg:px-16 lg:py-32"
          style={{ backgroundColor: '#F7F4EF' }}
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="flex justify-center lg:col-span-5">
              <div className="relative aspect-square w-full max-w-[420px]">
                <img
                  src={STORY_DATA.boxImage}
                  alt={STORY_DATA.boxImageAlt}
                  className="h-full w-full object-contain"
                />
                <img
                  src={HERO_DATA.ringImage}
                  alt={HERO_DATA.ringImageAlt}
                  className="pointer-events-none absolute aspect-square object-contain"
                  style={{
                    width: `${staticRingWidthPercent}%`,
                    left: `${RING_END_X_PERCENT}%`,
                    top: `${RING_END_Y_PERCENT}%`,
                    transform: `translate(-${RING_CONTENT_CENTER_X * 100}%, -${RING_CONTENT_CENTER_Y * 100}%)`,
                  }}
                />
                <img
                  src={STORY_DATA.boxImage}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                  style={frontClipStyle}
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="mb-6 text-[10px] font-normal uppercase tracking-[0.34em] text-[#D4B47A] md:text-[11px]">
                {STORY_DATA.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2.4rem,5.2vw,4.8rem)] leading-[1.04] font-light tracking-[-0.02em] text-[#241A1C]">
                {STORY_DATA.headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <ul
                className="mt-10 divide-y border-y md:mt-12"
                style={{ borderColor: 'rgba(36, 26, 28, 0.14)' }}
              >
                {STORY_DATA.services.map((service) => (
                  <li
                    key={service.index}
                    className="flex items-center justify-between py-3.5 text-sm font-medium text-[#241A1C]"
                    style={{ borderColor: 'rgba(36, 26, 28, 0.14)' }}
                  >
                    <span>{service.title}</span>
                    <span className="text-[11px] font-medium tracking-[0.22em] text-[#8A6A34]">
                      {service.index}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <section
      id="top"
      ref={stageRef}
      className="relative h-[100svh] w-full overflow-hidden"
      style={{ backgroundColor: '#F7F4EF' }}
      aria-label="AURELLE Hero and Atelier"
    >
      <span id="story" className="pointer-events-none absolute top-0 left-0" aria-hidden="true" />

      {/* LAYER 1 (z-10): SECTION 2 — Soft Pearl #F7F4EF & Empty Box */}
      <div
        className="absolute inset-0 z-10 flex items-center text-[#241A1C]"
        style={{ backgroundColor: '#F7F4EF' }}
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-6 px-6 pt-20 pb-8 md:gap-10 md:px-12 lg:grid-cols-12 lg:gap-16 lg:px-16 lg:py-0">
          <div className="flex justify-center lg:col-span-5">
            <div
              ref={boxSlotRef}
              className="relative aspect-square w-[clamp(210px,54vw,320px)] lg:w-[clamp(320px,34vw,470px)]"
            >
              <img
                src={STORY_DATA.boxImage}
                alt={STORY_DATA.boxImageAlt}
                width={1254}
                height={1254}
                loading="eager"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-3 text-[10px] font-normal uppercase tracking-[0.34em] text-[#D4B47A] md:mb-5 md:text-[11px]">
              {STORY_DATA.eyebrow}
            </p>

            <h2
              ref={headlineRef}
              className="font-serif text-[clamp(2rem,5.4vw,4.7rem)] leading-[1.03] font-light tracking-[-0.02em]"
            >
              {STORY_DATA.headlineLines.map((line) => (
                <span
                  key={line}
                  data-fill-line
                  className="block bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg, #241A1C 0%, #241A1C var(--fill, 0%), #C7B9B2 var(--fill, 0%), #C7B9B2 100%)',
                  }}
                >
                  {line}
                </span>
              ))}
            </h2>

            <ul
              ref={servicesRef}
              className="mt-5 md:mt-8 lg:mt-10"
            >
              {STORY_DATA.services.map((service) => (
                <li
                  key={service.index}
                  data-service-item
                  className="group relative flex cursor-pointer items-center justify-between py-2.5 text-[13px] font-medium text-[#241A1C] transition-colors duration-300 hover:text-[#2A0E14] md:py-3.5 md:text-sm"
                >
                  {/* Animated scroll-drawn divider line (left -> right) */}
                  <span
                    data-service-divider
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#241A1C]/15"
                  />
                  {/* Hover champagne gold accent underline sweep */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#8A6A34] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                  <span className="transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                    {service.title}
                  </span>
                  <span className="flex items-center gap-2.5 text-[10px] font-medium tracking-[0.22em] text-[#8A6A34] md:text-[11px]">
                    <span>{service.index}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block -translate-x-1 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* LAYER 2 (z-20): HERO — Rich Velvet Burgundy #2A0E14 Panel */}
      <div
        ref={heroPanelRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden text-[#F7F4EF] will-change-transform"
        style={{ backgroundColor: '#2A0E14' }}
      >
        {/* Warm radial champagne glow behind the ring */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 52%, rgba(212, 180, 122, 0.14) 0%, #2A0E14 62%)',
          }}
          aria-hidden="true"
        />

        <div
          ref={heroChromeRef}
          className="relative flex h-full w-full flex-col items-center justify-center px-6"
        >
          <span
            ref={wordmarkRef}
            aria-label={HERO_DATA.wordmark}
            className="pointer-events-none -translate-y-12 flex select-none overflow-hidden pb-2 font-serif text-[clamp(3.3rem,15.5vw,15.8rem)] leading-none font-normal tracking-[0.14em] md:-translate-y-10"
          >
            {HERO_DATA.wordmark.split('').map((char, i) => (
              <span
                key={`${char}-${i}`}
                data-hero-letter
                className="inline-block bg-gradient-to-b from-[#F4E3BC] via-[#D4B47A] to-[#8C6D3A] bg-clip-text text-transparent"
              >
                {char}
              </span>
            ))}
          </span>

          <p
            data-hero-intro
            className="pointer-events-none absolute top-1/2 right-5 hidden -translate-y-1/2 text-[10px] font-light uppercase tracking-[0.34em] text-[#F7F4EF]/65 [writing-mode:vertical-rl] md:block lg:right-14"
          >
            {HERO_DATA.verticalTagline}
          </p>

          <div
            data-hero-intro
            className="absolute bottom-8 left-1/2 -translate-x-1/2 md:bottom-11"
          >
            <a
              ref={magneticCtaRef}
              href={HERO_DATA.primaryCtaHref}
              onClick={handleViewCollections}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#D4B47A] bg-transparent px-8 py-3.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#F7F4EF] transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#2A0E14] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B47A] md:text-[11px]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#D4B47A] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <span className="relative z-10">{HERO_DATA.primaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* LAYER 3 (z-30): THE ONLY RING — Upright with Float, Sheen & 1.8x Jeweller's Loupe */}
      <div
        ref={ringFlightRef}
        className="pointer-events-none absolute top-[53%] left-1/2 z-30 aspect-square w-[clamp(215px,52vw,310px)] will-change-transform lg:w-[clamp(260px,26.5vw,375px)]"
      >
        <div ref={ringIntroRef} className="relative h-full w-full will-change-transform">
          <div ref={ringFloatRef} className="relative h-full w-full will-change-transform">
            {/* Hover surface for specular sheen + circular Jeweller's Loupe */}
            <div
              ref={ringSurfaceRef}
              className="pointer-events-auto relative h-full w-full cursor-crosshair select-none"
              aria-label="AURELLE signature emerald halo ring — hover on desktop to magnify"
            >
              {/* Warm champagne ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[12%] rounded-full bg-[#D4B47A]/16 blur-3xl"
              />

              <img
                src={HERO_DATA.ringImage}
                alt={HERO_DATA.ringImageAlt}
                width={887}
                height={887}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                draggable={false}
                className="relative z-10 h-full w-full object-contain drop-shadow-[0_24px_44px_rgba(18,4,7,0.55)]"
              />

              {/* Diagonal specular light glint / sparkle sweep */}
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-[10%] z-20 rounded-full opacity-28 mix-blend-screen transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(circle at var(--sheen-x, 38%) var(--sheen-y, 32%), rgba(255,246,220,0.55) 0%, rgba(212,180,122,0.18) 22%, transparent 54%)',
                }}
              />

              {/* Circular Jeweller's Loupe (140px, 1.8x zoom, thin #D4B47A border) */}
              <div
                ref={loupeRef}
                aria-hidden="true"
                className="pointer-events-none absolute z-30 hidden rounded-full border-[1.5px] border-[#D4B47A] bg-[#2A0E14]/92 opacity-0 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-opacity duration-200 md:block"
                style={{
                  width: `${LOUPE_SIZE}px`,
                  height: `${LOUPE_SIZE}px`,
                  backgroundImage: `url(${HERO_DATA.ringImage})`,
                  backgroundRepeat: 'no-repeat',
                }}
              />
            </div>

            {/* Faint CSS mirror reflection */}
            <div
              ref={reflectionRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-[69%] left-0 h-full w-full overflow-hidden opacity-24"
              style={{
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 28%, transparent 52%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 28%, transparent 52%)',
              }}
            >
              <img
                src={HERO_DATA.ringImage}
                alt=""
                className="h-full w-full -scale-y-100 object-contain blur-[1.4px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* LAYER 4 (z-40): FRONT CLIPPED COPY OF box-empty.png */}
      <div
        ref={boxFrontOverlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-40 overflow-hidden will-change-[opacity]"
      >
        <img
          src={STORY_DATA.boxImage}
          alt=""
          className="h-full w-full object-contain"
          style={frontClipStyle}
        />
      </div>
    </section>
  );
}
