import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import { SHOP_DATA } from '../data/shop';
import { RingJourney } from '../components/RingJourney';
import { MagneticButton } from '../components/MagneticButton';
import { usePageTransition } from '../components/PageTransition';
import { usePageSeo } from '../lib/usePageSeo';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  lenisRef: React.RefObject<Lenis | null>;
}

const HOME_CATEGORIES = [
  {
    title: 'Rings',
    image: '/images/everyday-collection.png',
    imageAlt: 'Yellow gold solitaire diamond ring on warm silk',
    href: '/shop?category=Rings',
  },
  {
    title: 'Necklaces',
    image: '/images/diamond-collection.png',
    imageAlt: 'Yellow gold diamond pendant necklace on ivory silk',
    href: '/shop?category=Necklaces',
  },
  {
    title: 'Earrings',
    image: '/images/heritage-collection.png',
    imageAlt: 'Carved gold heritage drop earrings with seed pearls',
    href: '/shop?category=Earrings',
  },
  {
    title: 'Bracelets',
    image: '/images/bangles-collection.png',
    imageAlt: 'Pair of engraved yellow gold bangles on dark stone',
    href: '/shop?category=Bracelets',
  },
];

const HOME_BEST_SELLERS = [
  {
    id: 'best-ring',
    name: 'Clair Solitaire Ring',
    price: '$2,150',
    image: '/images/everyday-collection.png',
    hoverImage: '/images/collection-rings.png',
    alt: 'Yellow gold solitaire diamond ring on pale warm silk',
    href: '/product/clair-solitaire-ring',
  },
  {
    id: 'best-necklace',
    name: 'Lumière Pendant Set',
    price: '$3,200',
    image: '/images/diamond-collection.png',
    hoverImage: '/images/collection-necklaces.png',
    alt: 'Solitaire diamond pendant necklace with matching studs',
    href: '/product/lumiere-solitaire-pendant-set',
  },
  {
    id: 'best-bangles',
    name: 'Atelier Engraved Bangles',
    price: '$3,600',
    image: '/images/bangles-collection.png',
    hoverImage: '/images/collection-bracelets.png',
    alt: 'Hand-engraved yellow gold bangles on dark green stone',
    href: '/product/atelier-engraved-bangles',
  },
];

export function HomePage({ lenisRef }: HomePageProps) {
  const sectionsRef = useRef<HTMLDivElement | null>(null);
  const { navigateTo } = usePageTransition();

  usePageSeo({
    title: 'AURELLE — Fine Jewellery',
    description: SHOP_DATA.brand.tagline,
  });

  useEffect(() => {
    const container = sectionsRef.current;
    if (!container) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-home-stagger-grid]', container).forEach((grid) => {
        const cards = grid.querySelectorAll<HTMLElement>('[data-home-reveal]');
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 82%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-home-heading]', container).forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <main>
      {/* LOCKED APPROVED HERO + MAISON RING JOURNEY */}
      <RingJourney lenisRef={lenisRef} />

      <div ref={sectionsRef}>
        {/* 4 Category Tiles */}
        <section
          aria-labelledby="categories-heading"
          className="section-pad bg-[#2A0E14] px-6 text-[#F7F4EF] md:px-12 lg:px-16"
        >
          <div className="mx-auto max-w-[1440px]">
            <h2
              id="categories-heading"
              data-home-heading
              className="mb-10 font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] font-light tracking-[-0.015em] text-[#F5F0E7] md:mb-12"
            >
              Explore by category
            </h2>

            <div
              data-home-stagger-grid
              className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
            >
              {HOME_CATEGORIES.map((cat) => (
                <a
                  key={cat.title}
                  href={cat.href}
                  onClick={(e) => handleNav(e, cat.href)}
                  data-home-reveal
                  className="group relative flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36B]"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#F2EBDD]/10">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="relative mt-4 flex items-center justify-between border-t border-[#C6A36B]/30 pt-3">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#C6A36B] transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />
                    <span className="font-serif text-xl font-light text-[#F5F0E7] transition-colors duration-300 group-hover:text-[#C6A36B] md:text-2xl">
                      {cat.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-[#C6A36B] transition-transform duration-300 ease-out group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3 Best Sellers */}
        <section
          aria-labelledby="best-sellers-heading"
          className="section-pad bg-[#F7F4EF] px-6 text-[#241A1C] md:px-12 lg:px-16"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-10 flex flex-row flex-nowrap items-center justify-between gap-3 border-b border-[#C6A36B]/35 pb-5 md:mb-12 md:items-end md:gap-6 md:pb-7">
              <h2
                id="best-sellers-heading"
                data-home-heading
                className="shrink-0 whitespace-nowrap font-serif text-[clamp(1.35rem,6vw,1.75rem)] font-light tracking-[-0.015em] text-[#17130D] md:text-[clamp(2.2rem,4.2vw,3.6rem)]"
              >
                Best sellers
              </h2>
              <MagneticButton
                href="/shop"
                variant="outline-dark"
                className="shrink-0 whitespace-nowrap max-md:gap-2 max-md:py-2 max-md:pr-2 max-md:pl-3.5 max-md:text-[0.65rem] max-md:[&_span[aria-hidden=true]:last-child]:h-6 max-md:[&_span[aria-hidden=true]:last-child]:w-6"
              >
                View all jewellery
              </MagneticButton>
            </div>

            <div
              data-home-stagger-grid
              className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-10"
            >
              {HOME_BEST_SELLERS.map((piece) => (
                <a
                  key={piece.id}
                  href={piece.href}
                  onClick={(e) => handleNav(e, piece.href)}
                  data-home-reveal
                  className="group flex flex-col transition-transform duration-500 ease-out hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36B]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B1410]/10">
                    <img
                      src={piece.image}
                      alt={piece.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-0"
                    />
                    <img
                      src={piece.hoverImage}
                      alt={`${piece.name} detail`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-100"
                    />
                  </div>
                  <div className="relative mt-4 flex items-baseline justify-between gap-4 border-t border-[#C6A36B]/35 pt-4">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#C6A36B] transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />
                    <h3 className="font-serif text-2xl font-light text-[#17130D] transition-colors duration-300 group-hover:text-[#C6A36B]">
                      {piece.name}
                    </h3>
                    <span className="shrink-0 text-xs font-normal text-[#17130D]">
                      {piece.price}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Visit Us */}
        <section
          aria-labelledby="visit-us-heading"
          className="section-pad bg-[#2A0E14] px-6 text-[#F7F4EF] md:px-12 lg:px-16"
        >
          <div
            data-home-heading
            className="mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            <h2
              id="visit-us-heading"
              className="font-serif text-[clamp(2.4rem,4.8vw,4rem)] font-light tracking-[-0.02em] text-[#F5F0E7]"
            >
              Visit us
            </h2>
            <p className="mt-4 text-sm font-light text-[#F5F0E7]/90 md:text-[15px]">
              Private viewings by appointment at our Geneva salon.
            </p>
            <p className="mt-2 text-xs font-light text-[#C6A36B]">
              {SHOP_DATA.contact.address} · {SHOP_DATA.contact.hours[0].day},{' '}
              {SHOP_DATA.contact.hours[0].time}
            </p>
            <div className="mt-9">
              <MagneticButton href="/contact#booking" variant="outline-light">
                Plan your visit
              </MagneticButton>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
