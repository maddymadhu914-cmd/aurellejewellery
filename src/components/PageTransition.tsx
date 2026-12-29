import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import { SHOP_DATA } from '../data/shop';

gsap.registerPlugin(ScrollTrigger);

interface PageTransitionContextValue {
  navigateTo: (path: string) => void;
}

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null);

export function usePageTransition() {
  const ctx = useContext(PageTransitionContext);
  if (!ctx) {
    throw new Error('usePageTransition must be used within PageTransitionProvider');
  }
  return ctx;
}

interface PageTransitionProviderProps {
  lenisRef: React.RefObject<Lenis | null>;
  children: React.ReactNode;
}

export function PageTransitionProvider({
  lenisRef,
  children,
}: PageTransitionProviderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLSpanElement | null>(null);
  const isTransitioningRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const resetScrollAndTriggers = useCallback(() => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [lenisRef]);

  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      const id = window.setTimeout(() => {
        const el = document.querySelector<HTMLElement>(hash);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -72, duration: 0.9 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 220);
      return () => window.clearTimeout(id);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    lenisRef.current?.scrollTo(0, { immediate: true });

    const refresh = () => ScrollTrigger.refresh();
    const t1 = window.setTimeout(refresh, 100);
    const t2 = window.setTimeout(refresh, 550);

    const imgs = Array.from(document.querySelectorAll('img'));
    const pending: HTMLImageElement[] = [];
    imgs.forEach((img) => {
      if (!img.complete) {
        pending.push(img);
        img.addEventListener('load', refresh, { once: true });
        img.addEventListener('error', refresh, { once: true });
      }
    });

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      pending.forEach((img) => {
        img.removeEventListener('load', refresh);
        img.removeEventListener('error', refresh);
      });
    };
  }, [location.pathname, location.search, location.hash, lenisRef]);

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
    };
  }, []);

  const navigateTo = useCallback(
    (path: string) => {
      const currentFull = `${location.pathname}${location.search}${location.hash}`;
      if (path === currentFull) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        lenisRef.current?.scrollTo(0, { duration: 0.85 });
        return;
      }

      // Hash-only jump on the same page
      if (path.startsWith('#')) {
        const el = document.querySelector<HTMLElement>(path);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -72, duration: 0.9 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion || !curtainRef.current || !logoRef.current) {
        resetScrollAndTriggers();
        navigate(path);
        return;
      }

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      const curtain = curtainRef.current;
      const logo = logoRef.current;

      tlRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(curtain, { pointerEvents: 'none', yPercent: 100 });
          isTransitioningRef.current = false;
          ScrollTrigger.refresh();
        },
      });
      tlRef.current = tl;

      // 0.28s cover + 0.06s hold + 0.34s reveal = 0.68s total (< 0.8s)
      tl.set(curtain, { pointerEvents: 'auto', yPercent: 100 })
        .set(logo, { opacity: 0, y: 10 })
        .to(curtain, {
          yPercent: 0,
          duration: 0.28,
          ease: 'power3.inOut',
        })
        .to(
          logo,
          { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' },
          '-=0.1'
        )
        .add(() => {
          resetScrollAndTriggers();
          navigate(path);
        })
        .to({}, { duration: 0.06 })
        .to(logo, { opacity: 0, y: -8, duration: 0.12, ease: 'power2.in' })
        .to(
          curtain,
          { yPercent: -100, duration: 0.34, ease: 'power3.inOut' },
          '-=0.06'
        );
    },
    [location.pathname, location.search, location.hash, lenisRef, navigate, resetScrollAndTriggers]
  );

  return (
    <PageTransitionContext.Provider value={{ navigateTo }}>
      {children}

      <div
        ref={curtainRef}
        aria-hidden="true"
        className="bg-emerald-heritage pointer-events-none fixed inset-0 z-[120] flex items-center justify-center"
        style={{ transform: 'translateY(100%)' }}
      >
        <span
          ref={logoRef}
          className="select-none font-serif text-3xl font-normal uppercase tracking-[0.34em] text-champagne md:text-5xl"
          style={{ opacity: 0 }}
        >
          {SHOP_DATA.brand.name}
        </span>
      </div>
    </PageTransitionContext.Provider>
  );
}
