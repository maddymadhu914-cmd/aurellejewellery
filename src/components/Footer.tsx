import { SHOP_DATA } from '../data/shop';
import { usePageTransition } from './PageTransition';

export function Footer() {
  const { navigateTo } = usePageTransition();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <footer className="border-t border-[#D4B47A]/20 bg-[#2A0E14] text-[#F7F4EF]">
      <div className="mx-auto max-w-[1440px] px-6 pt-10 pb-[calc(88px+env(safe-area-inset-bottom))] md:px-10 md:pb-5 lg:px-14">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block font-serif text-xl font-normal uppercase tracking-[0.3em] text-[#D4B47A] transition-opacity hover:opacity-80"
            >
              {SHOP_DATA.brand.name}
            </a>
            <p className="mt-2 max-w-xs text-xs leading-relaxed font-light text-[#F7F4EF]/80">
              {SHOP_DATA.brand.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4B47A]">
              Explore
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-y-1.5">
              {SHOP_DATA.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="text-xs font-light text-[#F7F4EF]/85 transition-colors hover:text-[#D4B47A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4B47A]">
              Boutique
            </p>
            <address className="flex flex-col gap-1.5 text-xs font-light not-italic text-[#F7F4EF]/85">
              <span>{SHOP_DATA.contact.address}</span>
              <span>
                {SHOP_DATA.contact.hours[0].day}: {SHOP_DATA.contact.hours[0].time}
              </span>
              <a
                href={`mailto:${SHOP_DATA.contact.email}`}
                className="transition-colors hover:text-[#D4B47A]"
              >
                {SHOP_DATA.contact.email}
              </a>
            </address>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4B47A]">
              Connect
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:gap-y-1.5">
              {SHOP_DATA.contact.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-light text-[#F7F4EF]/85 transition-colors hover:text-[#D4B47A]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col items-start justify-between gap-2 pt-4 text-[11px] font-light text-[#F7F4EF]/65 sm:flex-row sm:items-center"
          style={{ borderTop: '1px solid rgba(212, 180, 122, 0.2)' }}
        >
          <span className="max-w-2xl">
            Fictional demo brand created for web design presentation.
          </span>
          <span className="shrink-0 uppercase tracking-[0.16em] text-[#D4B47A]">
            {SHOP_DATA.brand.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
