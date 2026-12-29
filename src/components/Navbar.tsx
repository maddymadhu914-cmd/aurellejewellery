import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import type Lenis from 'lenis';
import { SHOP_DATA } from '../data/shop';
import { useStore } from '../context/StoreContext';
import { usePageTransition } from './PageTransition';

interface NavbarProps {
  lenisRef: React.RefObject<Lenis | null>;
}

export function Navbar({ lenisRef }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { navigateTo } = usePageTransition();
  const { bagCount, wishlist, setBagOpen, setWishlistOpen, setSearchOpen } = useStore();

  const isDarkHeroTop =
    location.pathname === '/' ||
    location.pathname === '/bridal' ||
    location.pathname === '/our-story' ||
    location.pathname === '/shop' ||
    location.pathname === '/contact';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, lenisRef]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    navigateTo(href);
  };

  const useFrostedDark = !isDarkHeroTop || scrolled;

  const headerClasses =
    useFrostedDark && !menuOpen
      ? 'border-b border-[#D4B47A]/20 text-[#F7F4EF] shadow-[0_6px_28px_rgba(42,14,20,0.28)]'
      : 'bg-transparent border-b border-transparent text-[#F7F4EF]';

  const headerStyle =
    useFrostedDark && !menuOpen
      ? {
          backgroundColor: 'rgba(42, 14, 20, 0.90)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }
      : undefined;

  return (
    <>
      {/* =================================================================
          MOBILE TOP AREA (max-width: 767px) — Minimal centered wordmark only
          Hero bleeds all the way up to top: 0 with zero bulky header bar.
          ================================================================= */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-center md:hidden">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="pointer-events-auto font-serif text-base font-normal uppercase tracking-[0.34em] text-[#D4B47A] drop-shadow-[0_2px_8px_rgba(42,14,20,0.55)]"
          aria-label={`${SHOP_DATA.brand.name} Home`}
        >
          {SHOP_DATA.brand.name}
        </a>
      </div>

      {/* =================================================================
          DESKTOP & TABLET TOP HEADER (min-width: 768px) — Unchanged
          ================================================================= */}
      <header
        className={`fixed inset-x-0 top-0 z-50 hidden transition-all duration-400 md:block ${headerClasses}`}
        style={headerStyle}
      >
        <div className="mx-auto flex h-22 max-w-[1440px] items-center justify-between gap-4 px-10 lg:px-14">
          {/* Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="shrink-0 font-serif text-xl font-normal uppercase tracking-[0.3em] text-[#D4B47A] transition-opacity hover:opacity-80"
            aria-label={`${SHOP_DATA.brand.name} Home`}
          >
            {SHOP_DATA.brand.name}
          </a>

          {/* Primary Desktop Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {SHOP_DATA.navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-champagne"
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-champagne transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Utility Actions + Book a Visit CTA */}
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:text-champagne"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label={`Wishlist (${wishlist.length} saved)`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:text-champagne"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <motion.span
                  key={wishlist.length}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[9px] font-semibold text-emerald-deep"
                >
                  {wishlist.length}
                </motion.span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`Shopping bag (${bagCount} items)`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:text-champagne"
            >
              <ShoppingBag className="h-4 w-4" />
              {bagCount > 0 && (
                <motion.span
                  key={bagCount}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[9px] font-semibold text-emerald-deep"
                >
                  {bagCount}
                </motion.span>
              )}
            </button>

            <a
              href="/contact#booking"
              onClick={(e) => handleLink(e, '/contact#booking')}
              className="group relative hidden overflow-hidden rounded-full border border-[#D4B47A] px-5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F4EF] transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#2A0E14] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B47A] lg:inline-flex"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#D4B47A] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <span className="relative z-10">Book a Visit</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-11 w-11 items-center justify-center lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* =================================================================
          MOBILE BOTTOM FLOATING PILL NAVBAR (max-width: 767px)
          ================================================================= */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed right-4 bottom-4 left-4 z-[998] flex h-[58px] items-center justify-between rounded-full px-[18px] text-[#F7F4EF] md:hidden"
        style={{
          backgroundColor: 'rgba(42, 14, 20, 0.94)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(212, 180, 122, 0.25)',
          boxShadow: '0 10px 28px rgba(0, 0, 0, 0.32)',
        }}
      >
        {/* Left: compact AURELLE wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="shrink-0 font-serif text-[0.95rem] font-normal uppercase tracking-[0.26em] text-[#D4B47A]"
          aria-label={`${SHOP_DATA.brand.name} Home`}
        >
          {SHOP_DATA.brand.name}
        </a>

        {/* Right: Wishlist, Bag, Search, Menu (min 40px × 40px tap targets) */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`Wishlist (${wishlist.length} saved)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#F7F4EF] transition-colors hover:text-[#D4B47A]"
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4B47A] px-1 text-[9px] font-semibold text-[#2A0E14]">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            aria-label={`Shopping bag (${bagCount} items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#F7F4EF] transition-colors hover:text-[#D4B47A]"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {bagCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4B47A] px-1 text-[9px] font-semibold text-[#2A0E14]">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search jewellery"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#F7F4EF] transition-colors hover:text-[#D4B47A]"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#D4B47A] transition-colors hover:text-[#F7F4EF]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* =================================================================
          MOBILE FULL-SCREEN MENU DRAWER (z-1000, slides up above pill bar)
          ================================================================= */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[1000] flex flex-col justify-between bg-[#2A0E14] px-6 pt-8 pb-10 text-[#F7F4EF] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg uppercase tracking-[0.3em] text-[#D4B47A]">
                {SHOP_DATA.brand.name}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B47A]/40 text-[#F7F4EF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation">
              <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-[#D4B47A]">
                {SHOP_DATA.brand.descriptor}
              </p>
              <ul className="divide-y divide-[#D4B47A]/20 border-y border-[#D4B47A]/20">
                {SHOP_DATA.navigation.map((item, idx) => {
                  const isActive =
                    item.href === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04, duration: 0.32 }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleLink(e, item.href)}
                        className={`flex min-h-[48px] items-center py-3 font-serif text-3xl font-light ${
                          isActive ? 'text-[#D4B47A]' : 'text-[#F7F4EF]'
                        }`}
                      >
                        {item.label}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <a
                href="/contact#booking"
                onClick={(e) => handleLink(e, '/contact#booking')}
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#D4B47A] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#2A0E14]"
              >
                Book a Visit
              </a>
            </nav>

            <div className="text-xs font-light text-[#F7F4EF]/80">
              <p>{SHOP_DATA.contact.address}</p>
              <p className="mt-1 text-[#D4B47A]">{SHOP_DATA.contact.phone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
