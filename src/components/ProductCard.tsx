import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import type { Product } from '../data/shop';
import { useStore } from '../context/StoreContext';
import { usePageTransition } from './PageTransition';

interface ProductCardProps {
  product: Product;
  surface?: 'ivory' | 'white' | 'dark';
}

export function ProductCard({ product, surface = 'white' }: ProductCardProps) {
  const { addToBag, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const { navigateTo } = usePageTransition();
  const saved = isInWishlist(product.id);
  const isDark = surface === 'dark';

  const handleOpenDetail = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateTo(`/product/${product.slug}`);
  };

  return (
    <article className="group flex h-full min-w-0 flex-col transition-transform duration-500 ease-out hover:-translate-y-1">
      {/* Image Frame with Hover Second Angle & Quick Actions */}
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden border border-transparent transition-all duration-500 group-hover:border-champagne/45 group-hover:shadow-[0_14px_34px_rgba(7,29,23,0.12)] ${
          isDark ? 'bg-forest/40' : 'bg-ivory'
        }`}
      >
        <a
          href={`/product/${product.slug}`}
          onClick={handleOpenDetail}
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
        >
          <img
            src={product.images[0]}
            alt={product.imageAlts[0] ?? product.name}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.06] ${
              product.images[1] ? 'group-hover:opacity-0' : ''
            }`}
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={product.imageAlts[1] ?? product.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-100"
            />
          )}
        </a>

        {/* Minimal Status Badges */}
        <div className="pointer-events-none absolute top-1.5 left-1.5 flex flex-col gap-1 md:top-3.5 md:left-3.5 md:gap-1.5">
          {product.isNew && (
            <span className="bg-emerald-deep/90 px-1.5 py-[3px] text-[0.55rem] font-medium uppercase tracking-[0.14em] text-ivory md:px-2.5 md:py-1 md:text-[9px] md:tracking-[0.22em]">
              New
            </span>
          )}
          {product.isBestSeller && !product.isNew && (
            <span className="bg-ivory/95 px-1.5 py-[3px] text-[0.55rem] font-medium uppercase tracking-[0.14em] text-emerald-deep md:px-2.5 md:py-1 md:text-[9px] md:tracking-[0.22em]">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.86 }}
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute top-1.5 right-1.5 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-white/90 text-charcoal backdrop-blur-sm transition-colors hover:bg-champagne hover:text-emerald-deep md:top-3.5 md:right-3.5 md:h-9 md:w-9"
        >
          <Heart className={`h-3 w-3 md:h-4 md:w-4 ${saved ? 'fill-emerald-deep text-emerald-deep' : ''}`} />
        </motion.button>

        {/* Bottom Action Bar on Hover / Focus */}
        <div className="absolute inset-x-1.5 bottom-1.5 flex gap-1 opacity-100 transition-all duration-300 md:inset-x-3 md:bottom-3 md:gap-2 lg:translate-y-2 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => addToBag(product)}
            className="group/btn relative inline-flex min-w-0 flex-1 items-center justify-center gap-1 overflow-hidden bg-[#2A0E14] px-2 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.1em] whitespace-nowrap text-[#F7F4EF] transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#2A0E14] md:gap-2 md:px-3 md:py-2.5 md:text-[10px] md:tracking-[0.2em]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#D4B47A] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-x-100"
            />
            <ShoppingBag className="relative z-10 h-3 w-3 shrink-0 md:h-3.5 md:w-3.5" />
            <span className="relative z-10 hidden min-[380px]:inline">Add to Bag</span>
            <span className="relative z-10 min-[380px]:hidden">Add</span>
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex h-[28px] w-[28px] shrink-0 items-center justify-center bg-white/95 text-charcoal transition-colors hover:bg-champagne hover:text-emerald-deep md:h-auto md:w-auto md:px-3 md:py-2.5"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Card Meta */}
      <div
        className={`mt-2.5 flex min-w-0 flex-1 flex-col justify-between border-t pt-2.5 md:mt-4 md:pt-4 ${
          isDark ? 'border-champagne/25' : 'border-charcoal/12'
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-col items-start gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-3">
            <a
              href={`/product/${product.slug}`}
              onClick={handleOpenDetail}
              className={`line-clamp-2 font-serif text-[0.85rem] leading-[1.25] font-normal transition-colors hover:text-champagne md:text-[1.45rem] md:leading-tight ${
                isDark ? 'text-ivory' : 'text-charcoal'
              }`}
            >
              {product.name}
            </a>
            <span
              className={`shrink-0 text-[0.82rem] font-medium md:text-sm md:font-normal ${
                isDark ? 'text-ivory' : 'text-charcoal'
              }`}
            >
              {product.priceLabel}
            </span>
          </div>
          <p className="mt-1 truncate text-[0.6rem] font-medium uppercase tracking-[0.04em] text-champagne md:text-[10px] md:tracking-[0.22em]">
            {product.material} · {product.category}
          </p>
        </div>
      </div>
    </article>
  );
}
