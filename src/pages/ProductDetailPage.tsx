import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { buildWhatsappUrl, getProductBySlug, SHOP_DATA } from '../data/shop';
import { usePageSeo } from '../lib/usePageSeo';
import { useStore } from '../context/StoreContext';
import { usePageTransition } from '../components/PageTransition';
import { MagneticButton } from '../components/MagneticButton';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToBag, toggleWishlist, isInWishlist } = useStore();
  const { navigateTo } = usePageTransition();

  const [imgIdx, setImgIdx] = useState(0);
  const [variant, setVariant] = useState('');
  const [size, setSize] = useState<string | undefined>(undefined);
  const [qty, setQty] = useState(1);
  const [openInfo, setOpenInfo] = useState<'delivery' | 'returns' | 'care' | null>('delivery');

  useEffect(() => {
    if (product) {
      setImgIdx(0);
      setVariant(product.variants[0]?.name ?? 'Signature Gold');
      setSize(product.sizes?.[0]);
      setQty(1);
    }
  }, [product]);

  usePageSeo({
    title: product
      ? `${product.name} — AURELLE Fine Jewellery`
      : 'Piece Not Found — AURELLE',
    description: product?.description ?? SHOP_DATA.brand.tagline,
  });

  if (!product) {
    return (
      <main className="flex min-h-[75svh] flex-col items-center justify-center bg-ivory px-6 pt-32 pb-20 text-center text-charcoal">
        <h1 className="font-serif text-4xl font-light">Piece not found</h1>
        <p className="mt-3 text-sm font-light text-charcoal/70">
          This sample item may have moved.
        </p>
        <div className="mt-8">
          <MagneticButton href="/shop" variant="emerald">
            Return to Shop
          </MagneticButton>
        </div>
      </main>
    );
  }

  const saved = isInWishlist(product.id);
  const related = SHOP_DATA.products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);
  const fallbackRelated =
    related.length >= 3
      ? related
      : [
          ...related,
          ...SHOP_DATA.products.filter(
            (p) => p.id !== product.id && !related.some((r) => r.id === p.id)
          ),
        ].slice(0, 3);

  return (
    <main className="bg-ivory pt-24 text-charcoal md:pt-28">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1440px] px-6 py-4 md:px-10 lg:px-14">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-charcoal/60"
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
          <span>/</span>
          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/shop');
            }}
            className="hover:text-champagne"
          >
            Shop
          </a>
          <span>/</span>
          <span className="text-emerald-deep">{product.name}</span>
        </nav>
      </div>

      {/* Product Main Section */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pb-20 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
        {/* Gallery */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="aspect-[4/5] w-full overflow-hidden bg-white">
            <img
              src={product.images[imgIdx] ?? product.images[0]}
              alt={product.imageAlts[imgIdx] ?? product.name}
              className="h-full w-full object-cover object-center transition-opacity duration-300"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3 sm:max-w-md">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`aspect-square overflow-hidden border bg-white ${
                    imgIdx === i ? 'border-champagne' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info & Controls */}
        <div className="flex flex-col lg:col-span-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-champagne">
            {product.category} · Sample Demo Piece
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2.3rem,4.4vw,3.5rem)] leading-[1.06] font-light">
            {product.name}
          </h1>
          <p className="mt-3 text-xl font-normal text-charcoal">
            {product.priceLabel}{' '}
            <span className="text-xs font-light text-charcoal/60">USD (demo price)</span>
          </p>

          <p className="mt-6 text-sm leading-[1.75] font-light text-charcoal/85">
            {product.description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-charcoal/12 py-5 text-xs">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                Material
              </dt>
              <dd className="mt-1 font-medium text-charcoal">{product.material}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                Gemstone
              </dt>
              <dd className="mt-1 font-medium text-charcoal">{product.gemstone}</dd>
            </div>
          </dl>

          {/* Variants */}
          <div className="mt-6">
            <p className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-charcoal/70">
              Finish: <span className="text-charcoal">{variant}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.name}
                  type="button"
                  onClick={() => setVariant(v.name)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs transition-colors ${
                    variant === v.name
                      ? 'border-emerald-deep bg-white text-emerald-deep'
                      : 'border-charcoal/20 text-charcoal/75 hover:border-champagne'
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: v.swatch }}
                  />
                  {v.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          {product.sizes && (
            <div className="mt-6">
              <p className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-charcoal/70">
                Select Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`min-w-12 border px-3.5 py-2 text-xs transition-colors ${
                      size === s
                        ? 'border-emerald-deep bg-emerald-deep text-ivory'
                        : 'border-charcoal/20 bg-white text-charcoal hover:border-champagne'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Bag + Wishlist */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center border border-charcoal/25 bg-white">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3 hover:bg-ivory"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-10 text-center text-sm font-medium">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-3 hover:bg-ivory"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <MagneticButton
              variant="emerald"
              className="flex-1"
              onClick={() => addToBag(product, { variant, size, quantity: qty })}
            >
              Add to Bag
            </MagneticButton>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/25 bg-white hover:border-champagne"
            >
              <Heart className={`h-4 w-4 ${saved ? 'fill-emerald-deep text-emerald-deep' : ''}`} />
            </button>
          </div>

          {/* WhatsApp Enquiry */}
          <a
            href={buildWhatsappUrl(
              `Hello AURELLE, I would like to enquire about the ${product.name} (${variant}${
                size ? `, Size ${size}` : ''
              }, demo price ${product.priceLabel}).`
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-champagne py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-deep transition-colors hover:bg-champagne hover:text-emerald-deep"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Enquire on WhatsApp</span>
          </a>

          <p className="mt-3 text-[11px] font-light text-charcoal/65">
            Demo shopping experience only — prices and stock are fictional and no real payment is processed.
          </p>

          {/* Delivery / Returns / Care Accordions */}
          <div className="mt-8 divide-y divide-charcoal/12 border-y border-charcoal/12">
            {[
              { id: 'delivery' as const, label: 'Delivery', icon: Truck, text: product.delivery },
              { id: 'returns' as const, label: 'Returns', icon: RotateCcw, text: product.returns },
              { id: 'care' as const, label: 'Care Instructions', icon: ShieldCheck, text: product.care },
            ].map((row) => {
              const Icon = row.icon;
              const open = openInfo === row.id;
              return (
                <div key={row.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenInfo(open ? null : row.id)}
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-[0.2em] text-charcoal"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-champagne" />
                      {row.label}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-champagne transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-4 text-sm leading-relaxed font-light text-charcoal/75">
                      {row.text}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="section-pad border-t border-charcoal/10 bg-white px-6 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="mb-10 font-serif text-[clamp(2rem,3.8vw,3.2rem)] font-light">
            You may also admire
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((p) => (
              <ProductCard key={p.id} product={p} surface="white" />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
