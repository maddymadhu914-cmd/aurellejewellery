import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOP_DATA } from '../data/shop';
import { usePageSeo } from '../lib/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { MagneticButton } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function OurStoryPage() {
  const pageRef = useRef<HTMLElement | null>(null);

  usePageSeo({
    title: 'Our Story — AURELLE Fine Jewellery',
    description:
      'Discover AURELLE brand philosophy, design inspiration, and five-stage fine jewellery craftsmanship from sketch to velvet box.',
  });

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-story-row]').forEach((row) => {
        gsap.from(row, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-ivory text-charcoal">
      <PageBanner
        breadcrumb="Our Story"
        eyebrow="Maison & Craftsmanship"
        title="A house shaped by stillness and heritage."
        subtitle="Combining international editorial restraint with traditional fine goldsmithing across eight quiet stages."
        image="/images/hero-emerald-ring.png"
        imageAlt="AURELLE emerald and diamond halo ring macro atelier photography"
      />

      {/* Unified Sequential Story + Craftsmanship */}
      <section
        id="craft"
        className="section-pad bg-ivory px-6 md:px-10 lg:px-14"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-16 md:gap-24">
          {SHOP_DATA.storySteps.map((step, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={step.index}
                data-story-row
                className="grid grid-cols-1 items-center gap-8 border-b border-charcoal/12 pb-16 last:border-b-0 last:pb-0 md:grid-cols-12 md:gap-12"
              >
                <div
                  className={`aspect-[4/3] overflow-hidden bg-white md:col-span-6 ${
                    reversed ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div
                  className={`md:col-span-6 ${
                    reversed ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'
                  }`}
                >
                  <p className="mb-3 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-champagne">
                    <span>{step.index}</span>
                    <span className="inline-block h-px w-6 bg-champagne" aria-hidden="true" />
                    <span>{step.eyebrow}</span>
                  </p>
                  <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-light text-charcoal">
                    {step.title}
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-[1.75] font-light text-charcoal/80 md:text-[15px]">
                    {step.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Final Finished Gallery */}
      <section className="section-pad bg-white px-6 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-col gap-4 border-b border-charcoal/12 pb-7 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.3em] text-champagne">
                09 · Gallery
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light">
                Finished Pieces
              </h2>
            </div>
            <MagneticButton href="/shop" variant="emerald">
              Shop the Collection
            </MagneticButton>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {[
              '/images/collection-rings.png',
              '/images/collection-necklaces.png',
              '/images/collection-earrings.png',
              '/images/collection-bracelets.png',
            ].map((src, i) => (
              <div key={src} className="aspect-[4/5] overflow-hidden bg-ivory">
                <img
                  src={src}
                  alt={`Finished AURELLE jewellery piece ${i + 1}`}
                  loading="lazy"
                    decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
