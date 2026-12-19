import { Link } from 'react-router-dom';
import { ArrowRightIcon, HeartIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { useSeo } from '../utils/seo';
import { tx } from '../utils/localization';

export function Favorites() {
  const { products, wishlist, isWishlisted, locale } = useStore();
  useSeo(
    tx(locale, 'Saved Favorites', 'சேமித்த விருப்பங்கள்'),
    tx(
      locale,
      'View and manage the groceries, grains, and essentials you saved to your favorites.',
      'நீங்கள் விருப்பங்களில் சேமித்த மளிகைப் பொருட்கள், தானியங்கள் மற்றும் அத்தியாவசியப் பொருட்களைப் பார்க்கவும்.'
    )
  );

  const favoriteProducts = products.filter((p) => isWishlisted(p.id) || wishlist.includes(p.id));

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A21]">{tx(locale, 'Saved Items', 'சேமித்த பொருட்கள்')}</p>
          <h1 className="mt-1 flex items-center gap-2.5 font-serif text-3xl font-bold tracking-tight text-[#0F3F16] sm:text-4xl">
            <HeartIcon className="h-7 w-7 fill-rose-500 text-rose-500" />
            {tx(locale, 'Your Favorites', 'உங்கள் விருப்பங்கள்')} ({favoriteProducts.length})
          </h1>
          <p className="mt-1 text-sm text-muted">
            {tx(
              locale,
              'Products saved with the heart icon appear here so you can add them to your cart anytime.',
              'இதய ஐகானால் சேமிக்கப்பட்ட பொருட்கள் இங்கே தோன்றும், எப்போது வேண்டுமானாலும் வண்டியில் சேர்க்கலாம்.'
            )}
          </p>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-[#2A8A21] hover:text-[#2A8A21]"
        >
          {tx(locale, 'Browse Catalogue', 'பட்டியலைப் பார்')} <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={HeartIcon}
            title={tx(locale, 'No favorites saved yet', 'இன்னும் விருப்பங்கள் எதுவும் சேமிக்கப்படவில்லை')}
            body={tx(
              locale,
              'Tap the heart icon on any product card to save items to your favorites for quick access.',
              'விரைவாக அணுக எந்தப் பொருள் அட்டையிலும் உள்ள இதய ஐகானைத் தட்டி சேமிக்கவும்.'
            )}
            action={
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#2A8A21] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15571E]"
              >
                {tx(locale, 'Explore Products', 'பொருட்களைப் பார்')} <ArrowRightIcon className="h-4 w-4" />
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
