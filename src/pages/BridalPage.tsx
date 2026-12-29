import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePageSeo } from '../lib/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { MagneticButton } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const STYLED_SUITES = [
  {
    id: 'engagement-suite',
    eyebrow: 'Suite 01 · Ceremony Promise',
    title: 'The Engagement Suite',
    story:
      'Quietly architectural solitaires and vintage-inspired halos balanced for lifelong daily wear. Every mount is proportioned around light entry and soft inner comfort.',
    pieces: [
      'Solène Emerald Halo Ring (18k Yellow Gold)',
      'Clair Sculpted Solitaire Band',
      'Matched Flush Wedding Guard',
    ],
    image: '/images/hero-emerald-ring.png',
    imageAlt: 'Oval emerald and diamond halo ring resting on travertine marble',
    primaryCta: 'Book Suite Viewing',
    primaryHref: '/contact#booking',
    secondaryCta: 'Explore in Shop',
    secondaryHref: '/shop?category=Rings',
  },
  {
    id: 'reception-edit',
    eyebrow: 'Suite 02 · Evening Luminous',
    title: 'The Reception Edit',
    story:
      'Delicate brilliance designed to catch candlelight without visual weight. Seamless chains, luminous diamond studs, and sleek silhouettes that pair effortlessly with modern couture.',
    pieces: [
      'Lumière Six-Prong Solitaire Pendant',
      'Vesper Matched Diamond Studs',
      'Nocturne Solid Gold Link Bracelet',
    ],
    image: '/images/diamond-collection.png',
    imageAlt: 'Yellow gold diamond pendant necklace with matching stud earrings on ivory silk',
    primaryCta: 'Book Suite Viewing',
    primaryHref: '/contact#booking',
    secondaryCta: 'Explore in Shop',
    secondaryHref: '/shop?category=Necklaces',
  },
  {
    id: 'heritage-muhurtham',
    eyebrow: 'Suite 03 · Ceremonial Heirloom',
    title: 'The Heritage Muhurtham',
    story:
      'Honouring contemporary Indian wedding traditions through hand-chased 22k gold relief, vivid emerald accents, and delicate seed-pearl movement built to pass down generations.',
    pieces: [
      'Sovereign Articulated Bridal Collar',
      'Heritage Carved Bell Drop Earrings',
      'Atelier Hand-Engraved Bangles Pair',
    ],
    image: '/images/bridal-collection.png',
    imageAlt: 'Ornate gold and emerald bridal necklace with matching drop earrings',
    primaryCta: 'Book Suite Viewing',
    primaryHref: '/contact#booking',
    secondaryCta: 'Explore in Shop',
    secondaryHref: '/shop?category=Bridal',
  },
];

const BESPOKE_STEPS = [
  {
    step: '01',
    title: 'Private Consultation',
    description:
      'An unhurried salon or virtual session to explore aesthetics, gemstones, ceremonial timelines, and heirloom stones.',
  },
  {
    step: '02',
    title: 'Sketch & Wax Preview',
    description:
      'Hand-drawn studies evolve into a carved wax model so you can verify proportions and comfort before casting.',
  },
  {
    step: '03',
    title: 'Final Hand-Setting',
    description:
      'Each diamond, emerald, and pearl is individually set, satin-finished, inspected, and presented in our velvet box.',
  },
];

export function BridalPage() {
  const pageRef = useRef<HTMLElement | null>(null);

  usePageSeo({
    title: 'Bridal Lookbook — AURELLE Fine Jewellery',
    description:
      'Modern international and heritage Indian bridal suites, styled lookbook rows, and bespoke bridal consultations.',
  });

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-bridal-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-[#F5F2EC] text-[#1A1815]">
      <PageBanner
        breadcrumb="Bridal"
        eyebrow="The Bridal Lookbook"
        title="Modern vows, timeless heritage."
        subtitle="Balancing understated international bridal silhouettes with richly detailed Indian heirloom craftsmanship."
        image="/images/bridal-collection.png"
        imageAlt="Ceremonial gold and emerald bridal necklace with matching drop earrings"
      />

      {/* Modern Bridal vs Heritage Bridal Intro Split */}
      <section className="section-pad bg-[#F5F2EC] px-6 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-2">
          <article
            data-bridal-reveal
            className="group flex flex-col overflow-hidden bg-[#ECE7DF]"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/images/everyday-collection.png"
                alt="Minimalist modern bridal solitaire diamond ring on warm silk"
                loading="lazy"
                    decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.05]"
              />
            </div>
            <div className="p-8 md:p-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A464]">
                Modern Bridal
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#1A1815]">
                Architectural clarity & quiet sparkle.
              </h2>
              <p className="mt-3 text-sm leading-relaxed font-light text-[#1A1815]/80">
                Sleek solitaire engagement rings, luminous diamond pendants, and refined studs designed to transition effortlessly beyond the wedding day.
              </p>
            </div>
          </article>

          <article
            data-bridal-reveal
            className="group flex flex-col overflow-hidden bg-[#2A0E14] text-[#F7F4EF]"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/images/heritage-collection.png"
                alt="Heritage carved gold bridal earrings with ivory seed pearls"
                loading="lazy"
                    decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.05]"
              />
            </div>
            <div className="p-8 md:p-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A464]">
                Heritage Bridal
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#F5F2EC]">
                Ceremonial warmth & heirloom detail.
              </h2>
              <p className="mt-3 text-sm leading-relaxed font-light text-[#F5F2EC]/80">
                Hand-engraved 22k gold suites, carved bell drop earrings, and emerald-set collars crafted to honour multi-day wedding celebrations.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* a) Styled Bridal Suites — 3 Alternating Full-Width Editorial Rows */}
      <section className="section-pad border-t border-[#1A1815]/10 bg-[#ECE7DF] px-6 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div data-bridal-reveal className="mb-14 max-w-xl">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.32em] text-[#C8A464]">
              Editorial Lookbook
            </p>
            <h2 className="font-serif text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.04] font-light text-[#1A1815]">
              Styled Bridal Suites
            </h2>
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {STYLED_SUITES.map((suite, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={suite.id}
                  data-bridal-reveal
                  className="grid grid-cols-1 items-center gap-10 border-b border-[#1A1815]/10 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16"
                >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden bg-[#0E0D0B] lg:col-span-6 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <img
                      src={suite.image}
                      alt={suite.imageAlt}
                      loading="lazy"
                    decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.04]"
                    />
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      reversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                    }`}
                  >
                    <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C8A464]">
                      {suite.eyebrow}
                    </p>
                    <h3 className="font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.06] font-light text-[#1A1815]">
                      {suite.title}
                    </h3>
                    <p className="mt-5 max-w-lg text-sm leading-[1.75] font-light text-[#1A1815]/80 md:text-[15px]">
                      {suite.story}
                    </p>

                    <div className="mt-6 border-t border-[#C8A464]/35 pt-5">
                      <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#1A1815]/70">
                        Included Pieces
                      </p>
                      <ul className="space-y-2 text-sm font-light text-[#1A1815]">
                        {suite.pieces.map((piece) => (
                          <li key={piece} className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A464]"
                            />
                            <span>{piece}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <MagneticButton href={suite.secondaryHref} variant="emerald">
                        {suite.secondaryCta}
                      </MagneticButton>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* b) The Bespoke Bridal Process — 3-Column Horizontal Timeline */}
      <section className="section-pad bg-[#F5F2EC] px-6 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div data-bridal-reveal className="mb-12 max-w-xl">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.32em] text-[#C8A464]">
              Commission Journey
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] font-light text-[#1A1815]">
              The Bespoke Bridal Process
            </h2>
          </div>

          <div
            data-bridal-reveal
            className="grid grid-cols-1 gap-10 border-t border-[#C8A464]/40 pt-10 md:grid-cols-3 md:gap-12"
          >
            {BESPOKE_STEPS.map((item) => (
              <div key={item.step} className="flex flex-col">
                <span className="font-serif text-4xl font-light text-[#C8A464]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-light text-[#1A1815]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed font-light text-[#1A1815]/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* c) Compact Private Bridal Consultation Strip */}
      <section className="border-t border-[#D4B47A]/20 bg-[#2A0E14] px-6 py-16 text-[#F7F4EF] md:px-10 md:py-20 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.32em] text-[#C8A464]">
              Private Bridal Consultation
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.8vw,3.2rem)] font-light text-[#F5F2EC]">
              Begin your bridal suite in stillness.
            </h2>
          </div>

          <div className="flex items-center">
            <MagneticButton href="/contact#booking" variant="gold">
              Book Appointment
            </MagneticButton>
          </div>
        </div>
      </section>
    </main>
  );
}
