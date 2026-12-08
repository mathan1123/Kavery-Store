import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartIcon, SearchIcon, SlidersHorizontalIcon, XIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { EASE_SMOOTH } from '../components/MotionPrimitives';
import { isProductInStock } from '../utils/products';
import { useSeo } from '../utils/seo';

const PACK_FILTERS = ['all', '50 g', '100 g', '250 g', '500 g', '1 kg', '2 kg', '5 kg'];

export function Shop() {
  const { products, categories, wishlist } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [packFilter, setPackFilter] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [wishlistOnly, setWishlistOnly] = useState(searchParams.get('favorites') === '1');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'name'>('featured');
  const savedCount = products.length
    ? wishlist.filter((id) => products.some((p) => p.id === id)).length
    : wishlist.length;

  const activeCategory = categories.find((c) => c.slug === initialCat || c.id === initialCat);

  useSeo(
    activeCategory ? `${activeCategory.name} — Catalogue` : 'Catalogue — Grains, Millets, Rice & Groceries',
    activeCategory?.description ||
      'Browse Kavery Stores online catalogue by category, pack size, availability and keyword search.'
  );

  const setCategory = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next);
  };

  const applySearch = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (searchInput.trim()) next.set('q', searchInput.trim());
    else next.delete('q');
    setSearchParams(next);
  };

  const clearAll = () => {
    setSearchInput('');
    setPackFilter('all');
    setInStockOnly(false);
    setWishlistOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  const queryTerm = (searchParams.get('q') || '').trim().toLowerCase();

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      if (initialCat !== 'all' && p.category !== initialCat) return false;
      if (inStockOnly && !isProductInStock(p)) return false;
      if (wishlistOnly && !wishlist.includes(p.id)) return false;
      if (packFilter !== 'all' && !p.variants.some((v) => v.label === packFilter && v.price > 0)) return false;
      if (queryTerm) {
        const hay = `${p.name} ${p.description} ${p.category} ${p.unitNote || ''}`.toLowerCase();
        if (!hay.includes(queryTerm)) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, initialCat, inStockOnly, wishlistOnly, wishlist, packFilter, queryTerm, sortBy]);

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-brand">Kavery Stores Catalogue</p>
          <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-brand-strong sm:text-4xl">
            {activeCategory ? activeCategory.name : 'All Store Products'}
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {activeCategory
              ? activeCategory.description
              : 'Browse grains, millets, rice, pulses, flours, spices, dry fruits, animal feed, household & hardware items.'}
          </p>
        </div>

        <form onSubmit={applySearch} className="flex w-full shrink-0 items-center gap-2 md:w-80">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search items..."
              className="input pl-9"
              aria-label="Filter catalogue by keyword"
            />
          </div>
          <button type="submit" className="h-11 shrink-0 rounded-xl bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-strong">
            Search
          </button>
        </form>
      </div>

      {/* Category Chips */}
      <div className="scrollbar-hide mt-5 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
            initialCat === 'all'
              ? 'border-brand bg-brand text-white'
              : 'border-line bg-surface text-ink hover:border-brand/50'
          }`}
        >
          All categories
        </button>
        {categories
          .filter((c) => c.active !== false)
          .map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.slug)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                initialCat === c.slug
                  ? 'border-brand bg-brand text-white'
                  : 'border-line bg-surface text-ink hover:border-brand/50'
              }`}
            >
              {c.name}
            </button>
          ))}
      </div>

      {/* Basic Product Filters */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3.5 shadow-soft">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-9 items-center gap-1.5 text-xs font-semibold text-muted">
            <SlidersHorizontalIcon className="h-3.5 w-3.5" /> Filters:
          </span>

          <select
            value={packFilter}
            onChange={(e) => setPackFilter(e.target.value)}
            aria-label="Filter by pack size"
            className="h-9 rounded-lg border border-line bg-canvas px-3 text-xs font-medium text-ink outline-none focus:border-brand"
          >
            {PACK_FILTERS.map((pack) => (
              <option key={pack} value={pack}>
                {pack === 'all' ? 'All pack sizes' : `Pack: ${pack}`}
              </option>
            ))}
          </select>

          <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-line bg-canvas px-3 text-xs font-medium text-ink">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-4 w-4 rounded border-line text-brand focus:ring-brand"
            />
            In stock only
          </label>

          <button
            type="button"
            onClick={() => setWishlistOnly((w) => !w)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
              wishlistOnly
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-line bg-canvas text-ink hover:border-brand/50'
            }`}
          >
            <HeartIcon className={`h-3.5 w-3.5 ${wishlistOnly ? 'fill-rose-500 text-rose-500' : 'text-muted'}`} />
            Favorites ({savedCount})
          </button>

          {(initialCat !== 'all' || queryTerm || packFilter !== 'all' || inStockOnly || wishlistOnly) && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex h-9 items-center gap-1 rounded-full bg-canvas px-3 text-xs font-medium text-muted hover:text-ink"
            >
              <XIcon className="h-3 w-3" /> Clear filters
            </button>
          )}
        </div>

        <div className="flex w-full items-center justify-between gap-3 sm:ml-auto sm:w-auto sm:justify-end">
          <span className="text-xs font-medium text-muted">{filtered.length} product(s)</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort products"
            className="h-9 rounded-lg border border-line bg-canvas px-3 text-xs font-medium text-ink outline-none focus:border-brand"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={SearchIcon}
            title="No matching products found"
            body="Try clearing a filter or searching with another keyword."
            action={
              <button
                type="button"
                onClick={clearAll}
                className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-strong"
              >
                Reset catalogue filters
              </button>
            }
          />
        </div>
      ) : (
        <motion.div
          key={`${initialCat}-${packFilter}-${inStockOnly}-${wishlistOnly}-${sortBy}-${queryTerm}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EASE_SMOOTH }}
          className="mt-6 grid grid-cols-1 gap-3 min-[350px]:grid-cols-2 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 xl:grid-cols-5"
        >
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
