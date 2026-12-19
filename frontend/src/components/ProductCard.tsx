import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartIcon, MinusIcon, PlusIcon, ShoppingCartIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../contexts/StoreContext';
import { formatPrice } from '../utils/format';
import { getDefaultVariant, getSellableVariants } from '../utils/products';
import { EASE_SMOOTH } from './MotionPrimitives';
import type { Product } from '../types/store';
import { localizeProductName, localizeVariantLabel, t, tx } from '../utils/localization';

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { addToCart, queueCartItem, user, isWishlisted, toggleWishlist, locale } = useStore();
  const displayName = localizeProductName(product.id, product.name, locale);
  const navigate = useNavigate();
  const saved = isWishlisted(product.id);

  const sellableVariants = useMemo(() => getSellableVariants(product), [product]);
  const defaultVariant = useMemo(() => getDefaultVariant(product), [product]);
  const [selectedLabel, setSelectedLabel] = useState(defaultVariant.label);
  const [qty, setQty] = useState(1);

  const activeVariant =
    sellableVariants.find((v) => v.label === selectedLabel) || sellableVariants[0] || defaultVariant;
  const inStock = activeVariant.stock > 0 && activeVariant.price > 0;
  const stockLabel = inStock ? t('inStock', locale) : t('outOfStock', locale);
  const compactStockLabel = inStock ? tx(locale, 'In stock', 'இருப்பு') : tx(locale, 'Out of stock', 'இல்லை');

  const handleAdd = () => {
    if (!inStock) return;
    if (!user || user.role !== 'customer') {
      if (queueCartItem(product.id, activeVariant.label, qty)) {
        toast.info(
          tx(
            locale,
            'Please sign in with a customer account to add items to your cart',
            'உங்கள் வண்டியில் பொருட்களைச் சேர்க்க வாடிக்கையாளர் கணக்கில் உள்நுழையவும்'
          )
        );
        navigate('/login?redirect=/cart');
      }
      return;
    }
    addToCart(product.id, activeVariant.label, qty, { openDrawer: true });
    setQty(1);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.24, ease: EASE_SMOOTH }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface p-2.5 shadow-soft transition-shadow duration-300 hover:border-[#2A8A21]/40 hover:shadow-lift sm:rounded-2xl sm:p-3"
    >
      <div
        className={`card-sheen relative overflow-hidden rounded-xl bg-[#F6F8F5] ${
          compact ? 'aspect-[4/3] sm:aspect-square' : 'aspect-square'
        }`}
      >
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={displayName}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>
        <span
          title={stockLabel}
          className={`pointer-events-none absolute left-2 top-2 inline-flex min-w-0 max-w-[calc(100%-3rem)] items-center gap-1 rounded py-0.5 font-bold text-white shadow-sm ${
            compact ? 'px-1.5 text-[9px] sm:px-2 sm:text-[10px]' : 'px-2 text-[10px]'
          } ${
            inStock ? 'bg-[#2A8A21]' : 'bg-rose-600'
          }`}
        >
          <span className="min-w-0 truncate">
            {compact ? <span className="sm:hidden">{compactStockLabel}</span> : null}
            <span className={compact ? 'hidden sm:inline' : undefined}>{stockLabel}</span>
          </span>
        </span>
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={
            saved
              ? tx(locale, `Remove ${displayName} from favorites`, `${displayName} விருப்பங்களிலிருந்து நீக்கு`)
              : tx(locale, `Save ${displayName} to favorites`, `${displayName} விருப்பங்களில் சேமி`)
          }
          aria-pressed={saved}
          className={`absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border shadow-sm transition-colors sm:h-8 sm:w-8 ${
            saved
              ? 'border-rose-200 bg-rose-50 text-rose-500'
              : 'border-line bg-white/95 text-muted hover:border-rose-200 hover:text-rose-500'
          }`}
        >
          <HeartIcon className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col pt-2.5 sm:pt-3">
        <Link
          to={`/product/${product.id}`}
          className="line-clamp-2 min-h-[2.25rem] font-display text-[13px] font-bold leading-snug text-ink transition-colors hover:text-[#2A8A21] sm:min-h-[2.4rem] sm:text-sm"
        >
          {displayName}
        </Link>
        <p className="mt-0.5 text-[11px] text-muted">({localizeVariantLabel(activeVariant.label, locale)})</p>

        {sellableVariants.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1" role="group" aria-label={t('packSize', locale)}>
            {sellableVariants.map((v) => {
              const selected = v.label === activeVariant.label;
              const disabled = v.stock <= 0;
              return (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => {
                    setSelectedLabel(v.label);
                    setQty(1);
                  }}
                  className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                    selected
                      ? 'border-[#2A8A21] bg-[#E9F7E8] text-[#15571E]'
                      : disabled
                        ? 'border-line bg-canvas text-muted/60 line-through'
                        : 'border-line bg-surface text-ink hover:border-[#2A8A21]/50'
                  }`}
                >
                  {localizeVariantLabel(v.label, locale)}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-auto pt-3">
          <p className="font-display text-base font-extrabold text-ink tabular-nums">
            {formatPrice(activeVariant.price)}
          </p>

          <div className="mt-2 flex items-center gap-1 sm:gap-1.5">
            <div className="inline-flex h-8 shrink-0 items-center rounded-lg border border-line bg-canvas">
              <button
                type="button"
                disabled={!inStock || qty <= 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label={t('decreaseQuantity', locale)}
                className="flex h-full w-5 items-center justify-center text-ink hover:text-[#2A8A21] disabled:opacity-35 sm:w-6"
              >
                <MinusIcon className="h-3 w-3" />
              </button>
              <span className="w-5 text-center text-[11px] font-bold tabular-nums sm:w-6 sm:text-xs">{qty}</span>
              <button
                type="button"
                disabled={!inStock || qty >= activeVariant.stock}
                onClick={() => setQty((q) => Math.min(activeVariant.stock, q + 1))}
                aria-label={t('increaseQuantity', locale)}
                className="flex h-full w-5 items-center justify-center text-ink hover:text-[#2A8A21] disabled:opacity-35 sm:w-6"
              >
                <PlusIcon className="h-3 w-3" />
              </button>
            </div>

            <motion.button
              type="button"
              disabled={!inStock}
              whileTap={inStock ? { scale: 0.94 } : undefined}
              onClick={handleAdd}
              aria-label={inStock ? t('add', locale) : t('outOfStock', locale)}
              className={`inline-flex h-8 min-w-0 flex-1 items-center justify-center gap-1 rounded-lg bg-[#2A8A21] font-bold text-white transition-colors hover:bg-[#15571E] disabled:cursor-not-allowed disabled:bg-line disabled:text-muted ${
                compact ? 'px-1 text-[10px]' : 'px-2 text-[11px]'
              } sm:px-2.5 sm:text-xs`}
            >
              <ShoppingCartIcon className={`${compact ? 'h-3 w-3 sm:h-3.5 sm:w-3.5' : 'h-3.5 w-3.5'} shrink-0`} aria-hidden />
              <span className={compact ? 'min-w-0 truncate' : undefined}>{inStock ? t('add', locale) : t('outOfStock', locale)}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
