import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { SHOP_DATA, type ProductCategory } from '../data/shop';
import { usePageSeo } from '../lib/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { ProductCard } from '../components/ProductCard';

type CategoryFilter = 'All' | ProductCategory;
type FlagFilter = 'all' | 'new' | 'best';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Rings',
  'Necklaces',
  'Earrings',
  'Bracelets',
  'Bridal',
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') as CategoryFilter | null;
  const initialFlag = searchParams.get('filter') as FlagFilter | null;

  const [category, setCategory] = useState<CategoryFilter>(
    initialCat && CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [flag, setFlag] = useState<FlagFilter>(
    initialFlag === 'new' || initialFlag === 'best' ? initialFlag : 'all'
  );
  const [sort, setSort] = useState<SortOption>('featured');
  const [search, setSearch] = useState('');

  usePageSeo({
    title: 'Shop — AURELLE Fine Jewellery',
    description:
      'Browse AURELLE rings, necklaces, earrings, bracelets, and bridal suites with filters, wishlist, quick view, and demo bag.',
  });

  useEffect(() => {
    const c = searchParams.get('category') as CategoryFilter | null;
    const f = searchParams.get('filter') as FlagFilter | null;
    setCategory(c && CATEGORIES.includes(c) ? c : 'All');
    setFlag(f === 'new' || f === 'best' ? f : 'all');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...SHOP_DATA.products];

    if (category !== 'All') {
      list = list.filter((p) =>
        category === 'Bridal'
          ? p.isBridal || (p.category as string) === 'Bridal'
          : p.category === category
      );
    }

    if (flag === 'new') list = list.filter((p) => p.isNew);
    if (flag === 'best') list = list.filter((p) => p.isBestSeller);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.gemstone.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sort === 'price-asc') list.sort((a, b) => a.priceUsd - b.priceUsd);
    if (sort === 'price-desc') list.sort((a, b) => b.priceUsd - a.priceUsd);

    return list;
  }, [category, flag, search, sort]);

  const handleCategory = (next: CategoryFilter) => {
    setCategory(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'All') params.delete('category');
    else params.set('category', next);
    setSearchParams(params);
  };

  const handleFlag = (next: FlagFilter) => {
    setFlag(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('filter');
    else params.set('filter', next);
    setSearchParams(params);
  };

  return (
    <main className="bg-ivory text-charcoal">
      <PageBanner
        compact
        breadcrumb="Shop"
        eyebrow="The Collection"
        title="Fine Jewellery"
        subtitle="Explore contemporary heirlooms crafted in warm gold and natural gemstones. Demo prices in USD — no real payment is processed."
        image="/images/diamond-collection.png"
        imageAlt="AURELLE fine jewellery collection banner featuring solitaire diamond necklace and studs"
      />

      <section className="section-pad bg-ivory px-3 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          {/* Controls Toolbar */}
          <div className="flex flex-col gap-6 border-b border-charcoal/12 pb-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Category Tabs */}
              <div
                role="tablist"
                aria-label="Filter by category"
                className="no-scrollbar flex items-center gap-5 overflow-x-auto pb-1"
              >
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleCategory(cat)}
                      className={`relative shrink-0 pb-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors ${
                        active ? 'text-emerald-deep' : 'text-charcoal/60 hover:text-charcoal'
                      }`}
                    >
                      {cat}
                      {active && (
                        <motion.span
                          layoutId="shop-cat-underline"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-champagne"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Search & Sort */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-charcoal/50" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search pieces…"
                    aria-label="Search pieces"
                    className="w-full rounded-full border border-charcoal/20 bg-white py-2 pr-4 pl-9 text-xs text-charcoal placeholder:text-charcoal/45 focus:border-champagne focus:outline-none sm:w-52"
                  />
                </div>

                <label className="sr-only" htmlFor="shop-sort">
                  Sort by price
                </label>
                <select
                  id="shop-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="rounded-full border border-charcoal/20 bg-white px-4 py-2 text-xs text-charcoal focus:border-champagne focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* New Arrivals / Best Sellers Pills + Count */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'all', label: 'All Pieces' },
                    { id: 'new', label: 'New Arrivals' },
                    { id: 'best', label: 'Best Sellers' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleFlag(item.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
                      flag === item.id
                        ? 'border-emerald-deep bg-emerald-deep text-ivory'
                        : 'border-charcoal/20 bg-white text-charcoal hover:border-champagne'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="text-xs font-light text-charcoal/70">
                Showing {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} (demo catalog)
              </p>
            </div>
          </div>

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-serif text-3xl font-light text-charcoal">
                No pieces match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setFlag('all');
                  setSearch('');
                  setSearchParams({});
                }}
                className="mt-6 rounded-full border border-emerald-deep px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] text-emerald-deep hover:bg-emerald-deep hover:text-ivory"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-2 md:gap-x-7 md:gap-y-12 lg:grid-cols-3">
              {filtered.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.28) }}
                  className="min-w-0"
                >
                  <ProductCard product={product} surface="ivory" />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
