import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Single global Lenis instance (desktop mouse/wheel only).
 * Mobile & touch devices keep 100% pure native browser momentum scrolling.
 */
export function useLenisScrollTrigger() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isTouchOrMobile = window.matchMedia(
      '(max-width: 1024px), (pointer: coarse)'
    ).matches;

    const refreshAfterLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshAfterLoad, { once: true });

    if (prefersReducedMotion || isTouchOrMobile) {
      return () => {
        window.removeEventListener('load', refreshAfterLoad);
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('load', refreshAfterLoad);
      gsap.ticker.remove(raf);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
