import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePageTransition } from './PageTransition';

gsap.registerPlugin(ScrollTrigger);

interface PageBannerProps {
  breadcrumb: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  compact?: boolean;
}

export function PageBanner({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  compact = false,
}: PageBannerProps) {
  const bannerRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const { navigateTo } = usePageTransition();

  useEffect(() => {
    const banner = bannerRef.current;
    const img = imgRef.current;
    if (!banner || !img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.07, yPercent: 0 },
        {
          scale: 1.01,
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: banner,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.from(banner.querySelectorAll('[data-banner-el]'), {
        y: 16,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, banner);

    return () => ctx.revert();
  }, [image]);

  return (
    <section
      ref={bannerRef}
      className={`bg-emerald-heritage relative flex w-full items-end overflow-hidden text-ivory ${
        compact ? 'min-h-[42svh] md:min-h-[48svh]' : 'min-h-[58svh] md:min-h-[64svh]'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src={image}
          alt={imageAlt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2A0E14]/92 via-[#2A0E14]/68 to-[#2A0E14]/32" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A0E14]/84 via-transparent to-[#2A0E14]/35" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-14 md:px-10 lg:px-14">
        <nav
          data-banner-el
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory/75"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="hover:text-champagne"
          >
            Home
          </a>
          <span aria-hidden="true" className="text-champagne">/</span>
          <span className="text-champagne">{breadcrumb}</span>
        </nav>

        {eyebrow && (
          <p
            data-banner-el
            className="mb-2 text-[10px] font-medium uppercase tracking-[0.32em] text-champagne"
          >
            {eyebrow}
          </p>
        )}

        <h1
          data-banner-el
          className="max-w-3xl font-serif text-[clamp(2.6rem,5.8vw,4.9rem)] leading-[1.03] font-light tracking-[-0.02em] text-ivory"
        >
          {title}
        </h1>
        <p
          data-banner-el
          className="mt-4 max-w-lg text-sm leading-relaxed font-light text-ivory/90 md:text-[15px]"
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
