import { Link } from 'react-router-dom';
import { ArrowRightIcon, HeartIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { useSeo } from '../utils/seo';

export function Favorites() {
  useSeo('Saved Favorites', 'View and manage the groceries, grains, and essentials you saved to your favorites.');
  const { products, wishlist, isWishlisted } = useStore();

  const favoriteProducts = products.filter((p) => isWishlisted(p.id) || wishlist.includes(p.id));

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A21]">Saved Items</p>
          <h1 className="mt-1 flex items-center gap-2.5 font-serif text-3xl font-bold tracking-tight text-[#0F3F16] sm:text-4xl">
            <HeartIcon className="h-7 w-7 fill-rose-500 text-rose-500" />
            Your Favorites ({favoriteProducts.length})
          </h1>
          <p className="mt-1 text-sm text-muted">
            Products saved with the heart icon appear here so you can add them to your cart anytime.
          </p>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-[#2A8A21] hover:text-[#2A8A21]"
        >
          Browse Catalogue <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={HeartIcon}
            title="No favorites saved yet"
            body="Tap the heart icon on any product card to save items to your favorites for quick access."
            action={
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#2A8A21] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15571E]"
              >
                Explore Products <ArrowRightIcon className="h-4 w-4" />
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-3 min-[350px]:grid-cols-2 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 xl:grid-cols-5">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
