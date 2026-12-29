import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsappUrl, SHOP_DATA } from '../data/shop';
import { useStore } from '../context/StoreContext';
import { usePageTransition } from './PageTransition';
import { MagneticButton } from './MagneticButton';

export function DrawersAndModals() {
  const {
    bag,
    wishlist,
    bagSubtotal,
    isBagOpen,
    isWishlistOpen,
    isSearchOpen,
    quickViewProduct,
    toastMessage,
    setBagOpen,
    setWishlistOpen,
    setSearchOpen,
    setQuickViewProduct,
    updateBagQty,
    removeFromBag,
    clearBag,
    addToBag,
    toggleWishlist,
    isInWishlist,
  } = useStore();
  const { navigateTo } = usePageTransition();

  const [query, setQuery] = useState('');
  const [qvImageIdx, setQvImageIdx] = useState(0);
  const [qvVariant, setQvVariant] = useState('');
  const [qvSize, setQvSize] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (quickViewProduct) {
      setQvImageIdx(0);
      setQvVariant(quickViewProduct.variants[0]?.name ?? 'Signature Gold');
      setQvSize(quickViewProduct.sizes?.[0]);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBagOpen(false);
        setWishlistOpen(false);
        setSearchOpen(false);
        setQuickViewProduct(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setBagOpen, setWishlistOpen, setSearchOpen, setQuickViewProduct]);

  const wishlistProducts = SHOP_DATA.products.filter((p) =>
    wishlist.includes(p.id)
  );

  const searchResults = query.trim()
    ? SHOP_DATA.products.filter((p) => {
        const q = query.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.gemstone.toLowerCase().includes(q)
        );
      })
    : SHOP_DATA.products.slice(0, 4);

  return (
    <>
      {/* SEARCH OVERLAY */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-emerald-deep/82 px-4 pt-20 md:pt-28"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search AURELLE jewellery"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-ivory p-6 text-charcoal shadow-2xl md:p-8"
            >
              <div className="flex items-center gap-3 border-b border-charcoal/20 pb-4">
                <Search className="h-5 w-5 text-champagne" />
                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rings, emerald, bridal, bangles…"
                  className="flex-1 bg-transparent font-serif text-2xl font-light text-charcoal placeholder:text-charcoal/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 text-charcoal/70 hover:text-charcoal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6">
                <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.26em] text-champagne">
                  {query.trim() ? `Matches (${searchResults.length})` : 'Popular Pieces'}
                </p>
                {searchResults.length === 0 ? (
                  <p className="py-6 text-sm font-light text-charcoal/70">
                    No pieces matched “{query}”. Try searching for Rings, Bridal, or Gold.
                  </p>
                ) : (
                  <ul className="divide-y divide-charcoal/10">
                    {searchResults.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery('');
                            navigateTo(`/product/${p.slug}`);
                          }}
                          className="flex w-full items-center gap-4 py-3 text-left transition-colors hover:bg-white/60"
                        >
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="h-14 w-12 object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-serif text-xl font-normal text-charcoal">
                              {p.name}
                            </p>
                            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">
                              {p.category} · {p.priceLabel}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-charcoal/40" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WISHLIST DRAWER */}
      <AnimatePresence>
        {isWishlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex justify-end bg-emerald-deep/75"
            onClick={() => setWishlistOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Wishlist"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col bg-ivory text-charcoal shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-charcoal/12 px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <Heart className="h-4 w-4 text-champagne" />
                  <h2 className="font-serif text-2xl font-normal">
                    Wishlist ({wishlistProducts.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(false)}
                  aria-label="Close wishlist"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {wishlistProducts.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <p className="font-serif text-2xl font-light text-charcoal">
                      Your wishlist is empty.
                    </p>
                    <p className="mt-2 max-w-xs text-sm font-light text-charcoal/70">
                      Save pieces you admire while exploring the collections.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-charcoal/12">
                    {wishlistProducts.map((item) => (
                      <li key={item.id} className="flex gap-4 py-5">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="h-24 w-20 object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setWishlistOpen(false);
                                  navigateTo(`/product/${item.slug}`);
                                }}
                                className="text-left font-serif text-xl font-normal hover:text-champagne"
                              >
                                {item.name}
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleWishlist(item.id, item.name)}
                                aria-label={`Remove ${item.name}`}
                                className="text-charcoal/50 hover:text-charcoal"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <p className="mt-0.5 text-sm font-light text-charcoal/80">
                              {item.priceLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setWishlistOpen(false);
                              addToBag(item);
                            }}
                            className="mt-3 w-fit border-b border-champagne pb-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-emerald-deep hover:text-champagne"
                          >
                            Move to Bag
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SHOPPING BAG DRAWER (Demo only — no real payment simulation) */}
      <AnimatePresence>
        {isBagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex justify-end bg-emerald-deep/75"
            onClick={() => setBagOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Shopping bag"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col bg-ivory text-charcoal shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-charcoal/12 px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-4 w-4 text-champagne" />
                  <h2 className="font-serif text-2xl font-normal">
                    Shopping Bag
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close shopping bag"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {bag.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <p className="font-serif text-2xl font-light text-charcoal">
                      Your bag is empty.
                    </p>
                    <div className="mt-6">
                      <MagneticButton
                        href="/shop"
                        variant="emerald"
                        onClick={() => setBagOpen(false)}
                      >
                        Explore Shop
                      </MagneticButton>
                    </div>
                  </div>
                ) : (
                  <ul className="divide-y divide-charcoal/12">
                    {bag.map((item) => (
                      <li key={item.key} className="flex gap-4 py-5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-24 w-20 object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-serif text-xl font-normal leading-tight">
                                {item.name}
                              </p>
                              <button
                                type="button"
                                onClick={() => removeFromBag(item.key)}
                                aria-label={`Remove ${item.name}`}
                                className="text-charcoal/50 hover:text-charcoal"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <p className="mt-1 text-[11px] font-light text-charcoal/70">
                              {item.variant}
                              {item.size ? ` · Size ${item.size}` : ''}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-charcoal/20">
                              <button
                                type="button"
                                onClick={() => updateBagQty(item.key, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="p-1.5 hover:bg-white"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-3 text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateBagQty(item.key, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="p-1.5 hover:bg-white"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-medium">
                              ${(item.priceUsd * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {bag.length > 0 && (
                <div className="border-t border-charcoal/15 bg-white px-6 py-5">
                  <div className="mb-3 flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-charcoal/75">
                      Demo Subtotal
                    </span>
                    <span className="font-serif text-2xl font-normal text-charcoal">
                      ${bagSubtotal.toLocaleString()} USD
                    </span>
                  </div>
                  <p className="mb-4 text-[11px] leading-relaxed font-light text-charcoal/70">
                    Demo shopping bag only — no real checkout or payment is processed.
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <MagneticButton
                      href={buildWhatsappUrl(
                        `Hello AURELLE, I would like to enquire about my demo selection:\n${bag
                          .map(
                            (i) =>
                              `• ${i.name} (${i.variant}${
                                i.size ? `, ${i.size}` : ''
                              }) × ${i.quantity}`
                          )
                          .join('\n')}`
                      )}
                      external
                      variant="emerald"
                      className="w-full"
                    >
                      Enquire via WhatsApp
                    </MagneticButton>
                    <button
                      type="button"
                      onClick={clearBag}
                      className="py-1.5 text-[10px] uppercase tracking-[0.22em] text-charcoal/60 hover:text-charcoal"
                    >
                      Clear Demo Bag
                    </button>
                  </div>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUICK VIEW MODAL */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-emerald-deep/82 p-4"
            onClick={() => setQuickViewProduct(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Quick view ${quickViewProduct.name}`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90svh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-ivory text-charcoal shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close quick view"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal hover:bg-champagne"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col bg-white p-4 md:col-span-6">
                <div className="aspect-[4/5] w-full overflow-hidden bg-ivory">
                  <img
                    src={quickViewProduct.images[qvImageIdx] ?? quickViewProduct.images[0]}
                    alt={quickViewProduct.imageAlts[qvImageIdx] ?? quickViewProduct.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                {quickViewProduct.images.length > 1 && (
                  <div className="mt-3 flex gap-2">
                    {quickViewProduct.images.map((img, i) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setQvImageIdx(i)}
                        aria-label={`View angle ${i + 1}`}
                        className={`h-16 w-14 overflow-hidden border ${
                          qvImageIdx === i ? 'border-champagne' : 'border-transparent opacity-70'
                        }`}
                      >
                        <img src={img} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-8">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-champagne">
                    {quickViewProduct.category} · Demo Piece
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-light text-charcoal">
                    {quickViewProduct.name}
                  </h2>
                  <p className="mt-2 text-lg font-normal text-charcoal">
                    {quickViewProduct.priceLabel}{' '}
                    <span className="text-xs font-light text-charcoal/60">USD (demo)</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed font-light text-charcoal/80">
                    {quickViewProduct.description}
                  </p>

                  <p className="mt-4 text-xs font-light text-charcoal/75">
                    <span className="font-medium text-charcoal">Material:</span>{' '}
                    {quickViewProduct.material} — {quickViewProduct.gemstone}
                  </p>

                  {/* Variants */}
                  <div className="mt-5">
                    <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-charcoal/70">
                      Finish: {qvVariant}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.variants.map((v) => (
                        <button
                          key={v.name}
                          type="button"
                          onClick={() => setQvVariant(v.name)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
                            qvVariant === v.name
                              ? 'border-emerald-deep bg-white text-emerald-deep'
                              : 'border-charcoal/20 text-charcoal/75'
                          }`}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: v.swatch }}
                          />
                          {v.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sizes */}
                  {quickViewProduct.sizes && (
                    <div className="mt-5">
                      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-charcoal/70">
                        Size
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {quickViewProduct.sizes.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setQvSize(s)}
                            className={`min-w-10 border px-3 py-1.5 text-xs ${
                              qvSize === s
                                ? 'border-emerald-deep bg-emerald-deep text-ivory'
                                : 'border-charcoal/20 text-charcoal hover:border-champagne'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <div className="flex gap-2.5">
                    <MagneticButton
                      variant="emerald"
                      className="flex-1"
                      onClick={() => {
                        addToBag(quickViewProduct, {
                          variant: qvVariant,
                          size: qvSize,
                        });
                        setQuickViewProduct(null);
                      }}
                    >
                      Add to Bag
                    </MagneticButton>
                    <button
                      type="button"
                      onClick={() =>
                        toggleWishlist(quickViewProduct.id, quickViewProduct.name)
                      }
                      aria-label="Toggle wishlist"
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/25 hover:border-champagne"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isInWishlist(quickViewProduct.id)
                            ? 'fill-emerald-deep text-emerald-deep'
                            : ''
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em]">
                    <a
                      href={buildWhatsappUrl(
                        `Hello AURELLE, I would like to enquire about the ${quickViewProduct.name} (${quickViewProduct.priceLabel} demo).`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-deep underline-offset-4 hover:text-champagne hover:underline"
                    >
                      Enquire on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const slug = quickViewProduct.slug;
                        setQuickViewProduct(null);
                        navigateTo(`/product/${slug}`);
                      }}
                      className="text-charcoal/75 hover:text-champagne"
                    >
                      Full Details →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-champagne/70 bg-emerald-deep px-6 py-3 text-xs font-normal tracking-[0.08em] text-ivory shadow-xl"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
