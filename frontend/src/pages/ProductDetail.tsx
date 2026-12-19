import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  CheckIcon,
  HeartIcon,
  ShoppingCartIcon,
  StarIcon
} from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { apiRequest } from '../lib/api';
import { formatDate, formatPrice } from '../utils/format';
import { getDefaultVariant, getSellableVariants } from '../utils/products';
import { QuantityStepper } from '../components/QuantityStepper';
import { ProductCard } from '../components/ProductCard';
import { EASE_SMOOTH } from '../components/MotionPrimitives';
import { useSeo } from '../utils/seo';
import {
  localizeCategoryName,
  localizeProductDescription,
  localizeProductName,
  localizeProductUnitNote,
  localizeVariantLabel,
  t,
  tx
} from '../utils/localization';
import type { ProductReview } from '../types/store';

interface ReviewEligibility {
  eligible: boolean;
  review: ProductReview | null;
}

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, categories, getProduct, addToCart, queueCartItem, startBuyNow, user, authLoading, isWishlisted, toggleWishlist, locale } = useStore();
  const product = id ? getProduct(id) : undefined;
  const productId = product?.id;
  const displayName = product ? localizeProductName(product.id, product.name, locale) : '';
  const displayDescription = product ? localizeProductDescription(product.id, product.description, locale, product.name) : '';
  const displayUnitNote = product ? localizeProductUnitNote(product.id, product.unitNote, locale, product.name) : undefined;

  useSeo(
    product ? displayName : tx(locale, 'Product not found', 'பொருள் கிடைக்கவில்லை'),
    displayDescription ||
      tx(locale, 'View pack variations, selling price and stock status at Kavery Stores.', 'காவேரி ஸ்டோர்ஸில் பேக் அளவுகள், விற்பனை விலை மற்றும் இருப்பு நிலையைப் பாருங்கள்.')
  );

  const sellableVariants = useMemo(() => (product ? getSellableVariants(product) : []), [product]);
  const defaultVariant = useMemo(() => (product ? getDefaultVariant(product) : undefined), [product]);
  const [selectedLabel, setSelectedLabel] = useState(defaultVariant?.label || '');
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [reviewEligibility, setReviewEligibility] = useState<ReviewEligibility | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState('');
  const [reviewSaving, setReviewSaving] = useState(false);

  useEffect(() => {
    if (defaultVariant) {
      setSelectedLabel(defaultVariant.label);
      setQty(1);
    }
  }, [defaultVariant]);

  useEffect(() => {
    if (!justAdded) return;
    const t = window.setTimeout(() => setJustAdded(false), 1400);
    return () => window.clearTimeout(t);
  }, [justAdded]);

  useEffect(() => {
    if (!productId) return;
    let active = true;
    setReviewsLoading(true);
    setReviewsError('');
    setReviewEligibility(null);

    const loadReviews = async () => {
      try {
        const productReviews = await apiRequest<ProductReview[]>(`/reviews/${productId}`);
        if (!active) return;
        setReviews(productReviews);

        if (user?.role === 'customer' && !authLoading) {
          const eligibility = await apiRequest<ReviewEligibility>(`/reviews/${productId}/mine`);
          if (!active) return;
          setReviewEligibility(eligibility);
          if (eligibility.review) {
            setReviewRating(eligibility.review.rating);
            setReviewComment(eligibility.review.comment);
          }
        }
      } catch (error) {
        if (active) {
          setReviewsError(error instanceof Error ? error.message : 'Could not load product reviews');
        }
      } finally {
        if (active) setReviewsLoading(false);
      }
    };

    void loadReviews();
    return () => {
      active = false;
    };
  }, [productId, user?.role, authLoading]);

  if (!product) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="font-display text-2xl font-bold">{tx(locale, 'Product not found', 'பொருள் கிடைக்கவில்லை')}</h1>
        <p className="mt-2 text-sm text-muted">
          {tx(locale, 'This item may currently be unavailable for online purchase.', 'இந்தப் பொருள் தற்போது ஆன்லைன் விற்பனைக்கு கிடைக்காமல் இருக்கலாம்.')}
        </p>
        <Link to="/shop" className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white">
          <ArrowLeftIcon className="h-4 w-4" /> {tx(locale, 'Back to catalogue', 'பட்டியலுக்குத் திரும்பு')}
        </Link>
      </div>
    );
  }

  const activeVariant =
    sellableVariants.find((v) => v.label === selectedLabel) || sellableVariants[0] || defaultVariant!;
  const inStock = activeVariant && activeVariant.stock > 0 && activeVariant.price > 0;
  const categoryObj = categories.find((c) => c.slug === product.category || c.id === product.category);
  const categoryDisplayName = localizeCategoryName(
    categoryObj?.slug || categoryObj?.id || product.category,
    locale,
    categoryObj?.name || product.category
  );
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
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
    if (addToCart(product.id, activeVariant.label, qty, { openDrawer: true })) {
      setJustAdded(true);
    }
  };

  const handleBuyNow = () => {
    if (!inStock) return;
    if (user?.role === 'admin') {
      navigate('/admin/products');
      return;
    }
    if (startBuyNow(product.id, activeVariant.label, qty)) {
      if (!user || user.role !== 'customer') {
        navigate('/login?redirect=/checkout?mode=buy-now');
      } else {
        navigate('/checkout?mode=buy-now');
      }
    }
  };

  const handleReviewSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!product || !reviewEligibility?.eligible) return;
    setReviewSaving(true);
    try {
      const savedReview = await apiRequest<ProductReview>(`/reviews/${product.id}`, {
        method: 'POST',
        body: JSON.stringify({ rating: reviewRating, comment: reviewComment })
      });
      setReviewEligibility({ eligible: true, review: savedReview });
      setReviews((current) => [savedReview, ...current.filter((review) => review.id !== savedReview.id)]);
      toast.success(tx(locale, 'Your review has been saved', 'உங்கள் விமர்சனம் சேமிக்கப்பட்டது'));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not save your review', 'உங்கள் விமர்சனத்தைச் சேமிக்க முடியவில்லை'));
    } finally {
      setReviewSaving(false);
    }
  };

  const averageRating = reviews.length
    ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length
    : 0;

  return (
    <div className="container-page py-8 sm:py-10">
      <nav className="mb-6 flex items-center gap-2 text-xs text-muted">
        <Link to="/" className="hover:text-brand">{t('home', locale)}</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-brand">
          {categoryDisplayName}
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-ink">{displayName}</span>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_SMOOTH }}
        className="grid gap-8 rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-8 lg:grid-cols-2 lg:gap-12"
      >
        <div className="group relative aspect-square overflow-hidden rounded-2xl border border-line bg-[#F7FAF5] sm:aspect-[4/3] lg:aspect-square">
          <motion.img
            key={product.image}
            initial={{ opacity: 0.7, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: EASE_SMOOTH }}
            src={product.image}
            alt={displayName}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            {categoryDisplayName}
          </p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">
              {displayName}
            </h1>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label={isWishlisted(product.id) ? tx(locale, 'Remove from favorites', 'விருப்பங்களிலிருந்து நீக்கு') : tx(locale, 'Save to favorites', 'விருப்பங்களில் சேமி')}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                isWishlisted(product.id)
                  ? 'border-rose-200 bg-rose-50 text-rose-500'
                  : 'border-line bg-surface text-muted hover:border-rose-200 hover:text-rose-500'
              }`}
            >
              <HeartIcon className={`h-5 w-5 ${isWishlisted(product.id) ? 'fill-rose-500' : ''}`} />
            </button>
          </div>
          <a href="#reviews" className="mt-2 inline-flex w-fit items-center gap-2 text-sm text-muted hover:text-brand">
            <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label={`${averageRating.toFixed(1)} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon key={star} className={`h-4 w-4 ${star <= Math.round(averageRating) ? 'fill-current' : ''}`} />
              ))}
            </span>
            {reviews.length
              ? locale === 'ta'
                ? `${averageRating.toFixed(1)} · ${reviews.length} விமர்சனங்கள்`
                : `${averageRating.toFixed(1)} · ${reviews.length} review${reviews.length === 1 ? '' : 's'}`
              : tx(locale, 'No reviews yet', 'இன்னும் விமர்சனங்கள் இல்லை')}
          </a>
          {displayUnitNote && (
            <p className="mt-1 text-xs font-medium text-muted">{displayUnitNote}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <motion.span
              key={activeVariant.price}
              initial={{ opacity: 0.5, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="font-display text-3xl font-extrabold text-brand-strong tabular-nums"
            >
              {formatPrice(activeVariant.price)}
            </motion.span>
            {inStock ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                <CheckCircle2Icon className="h-3.5 w-3.5" /> {t('inStock', locale)} ({activeVariant.stock} {tx(locale, 'available', 'கிடைக்கிறது')})
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
                <AlertCircleIcon className="h-3.5 w-3.5" /> {t('outOfStock', locale)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted">{displayDescription}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold text-ink">
              {tx(locale, 'Select pack / unit variation', 'பேக் / அளவு வகையைத் தேர்ந்தெடுக்கவும்')}
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
              {sellableVariants.map((v) => {
                const selected = v.label === activeVariant.label;
                return (
                  <motion.button
                    key={v.label}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setSelectedLabel(v.label);
                      setQty(1);
                    }}
                    className={`relative min-w-0 rounded-lg border px-2 py-2 text-left transition-all sm:rounded-xl sm:px-3.5 ${
                      selected
                        ? 'border-brand bg-brand-soft text-brand-strong shadow-sm'
                        : 'border-line bg-surface text-ink hover:border-brand/50'
                    }`}
                  >
                    <span className="block text-sm font-bold">{localizeVariantLabel(v.label, locale)}</span>
                    <span className="block text-xs text-muted">
                      {formatPrice(v.price)} {v.stock <= 0 ? `· ${t('outOfStock', locale)}` : ''}
                    </span>
                    {selected && (
                      <CheckCircle2Icon className="absolute -right-1.5 -top-1.5 h-4 w-4 fill-brand text-white" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 space-y-4 border-t border-line pt-6">
            <div className="flex items-center justify-between gap-3">
              <QuantityStepper
                value={qty}
                max={Math.max(1, activeVariant.stock)}
                onChange={setQty}
                size="sm"
              />
              <span className="text-xs text-muted">
                {tx(locale, 'Total', 'மொத்தம்')}:{' '}
                <strong className="font-display text-lg font-extrabold text-brand-strong tabular-nums">
                  {formatPrice(activeVariant.price * qty)}
                </strong>
              </span>
            </div>

            <div className="flex flex-row gap-2 sm:gap-3">
              <motion.button
                type="button"
                disabled={!inStock}
                whileTap={inStock ? { scale: 0.96 } : undefined}
                onClick={handleAddToCart}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-transparent bg-[#117d0d] px-2 text-xs font-semibold text-white transition-colors hover:bg-[#0d690a] disabled:cursor-not-allowed disabled:bg-line disabled:text-muted sm:h-12 sm:gap-2 sm:px-7 sm:text-[15px]"
              >
                {justAdded ? (
                  <>
                    <CheckIcon className="h-4 w-4 shrink-0" /> {tx(locale, 'Added to cart', 'வண்டியில் சேர்க்கப்பட்டது')}
                  </>
                ) : (
                  <>
                    <ShoppingCartIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                    {inStock ? tx(locale, 'Add to cart', 'வண்டியில் சேர்') : t('outOfStock', locale)}
                  </>
                )}
              </motion.button>

              <motion.button
                type="button"
                disabled={!inStock}
                whileTap={inStock ? { scale: 0.96 } : undefined}
                onClick={handleBuyNow}
                className="inline-flex h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#35a916] px-2 text-xs font-semibold text-white transition-colors hover:bg-[#288d10] disabled:cursor-not-allowed disabled:bg-line disabled:text-muted sm:h-12 sm:px-7 sm:text-[15px]"
              >
                <span className="sm:hidden">{tx(locale, 'Buy It Now', 'உடனே வாங்கு')}</span>
                <span className="hidden sm:inline">{tx(locale, 'Buy Now', 'இப்போது வாங்கு')}</span>
                <ArrowRightIcon className="hidden h-4 w-4 sm:inline" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      <section id="reviews" className="mt-12 scroll-mt-24">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
            <h2 className="font-display text-xl font-extrabold">{tx(locale, 'Product reviews', 'பொருள் விமர்சனங்கள்')}</h2>
            <p className="mt-1 text-sm text-muted">
              {reviews.length
                ? locale === 'ta'
                  ? `5-க்கு ${averageRating.toFixed(1)} · ${reviews.length} சரிபார்க்கப்பட்ட வாடிக்கையாளர் விமர்சனங்கள்`
                  : `${averageRating.toFixed(1)} out of 5 · ${reviews.length} verified customer review${reviews.length === 1 ? '' : 's'}`
                : tx(
                    locale,
                    'No reviews yet. Purchased this product? Be the first to share your experience.',
                    'இன்னும் விமர்சனங்கள் இல்லை. இந்தப் பொருளை வாங்கியிருந்தால் உங்கள் கருத்தைப் பகிரவும்.'
                  )}
            </p>

            {reviewsLoading ? (
              <p className="mt-5 text-sm text-muted">{tx(locale, 'Loading reviews...', 'விமர்சனங்கள் ஏற்றப்படுகின்றன...')}</p>
            ) : reviewsError ? (
              <p role="alert" className="mt-5 text-sm text-danger">{reviewsError}</p>
            ) : reviews.length === 0 ? (
              <p className="mt-5 rounded-xl bg-canvas p-4 text-sm text-muted">
                {tx(locale, 'Customer reviews will appear here.', 'வாடிக்கையாளர் விமர்சனங்கள் இங்கே தோன்றும்.')}
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {reviews.map((review) => (
                  <article key={review.id} className="border-t border-line pt-4 first:border-0 first:pt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-ink">{review.customerName}</p>
                      <time className="text-xs text-muted" dateTime={review.createdAt}>{formatDate(review.createdAt, locale)}</time>
                    </div>
                    <div className="mt-1 flex items-center gap-0.5 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <StarIcon key={star} className={`h-4 w-4 ${star <= review.rating ? 'fill-current' : ''}`} />
                      ))}
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted">{review.comment}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
            <h2 className="font-display text-xl font-extrabold">
              {reviewEligibility?.review
                ? tx(locale, 'Update your review', 'உங்கள் விமர்சனத்தைப் புதுப்பிக்கவும்')
                : tx(locale, 'Write a review', 'விமர்சனம் எழுதுங்கள்')}
            </h2>
            {reviewsLoading ? (
              <p className="mt-3 text-sm text-muted">{tx(locale, 'Checking your purchase...', 'உங்கள் கொள்முதல் சரிபார்க்கப்படுகிறது...')}</p>
            ) : reviewEligibility?.eligible ? (
              <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                <div>
                  <p className="mb-2 text-sm font-semibold text-ink">{tx(locale, 'Your rating', 'உங்கள் மதிப்பீடு')}</p>
                  <div className="flex items-center gap-1" role="radiogroup" aria-label={tx(locale, 'Your rating', 'உங்கள் மதிப்பீடு')}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={reviewRating === star}
                        aria-label={`${star} ${tx(locale, star === 1 ? 'star' : 'stars', 'நட்சத்திரம்')}`}
                        onClick={() => setReviewRating(star)}
                        className="rounded p-1 text-amber-500 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                      >
                        <StarIcon className={`h-7 w-7 ${star <= reviewRating ? 'fill-current' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <label htmlFor="product-review" className="block text-sm font-semibold text-ink">
                  {tx(locale, 'Your review', 'உங்கள் விமர்சனம்')}
                </label>
                <textarea
                  id="product-review"
                  required
                  maxLength={1000}
                  rows={5}
                  value={reviewComment}
                  onChange={(event) => setReviewComment(event.target.value)}
                  placeholder={tx(locale, 'Share what you liked about this product...', 'இந்தப் பொருளைப் பற்றி உங்கள் கருத்தைப் பகிரவும்...')}
                  className="input min-h-32 resize-y"
                />
                <p className="text-right text-xs text-muted">{reviewComment.length}/1000</p>
                <button
                  type="submit"
                  disabled={reviewSaving || !reviewComment.trim()}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {reviewSaving
                    ? tx(locale, 'Saving review...', 'சேமிக்கப்படுகிறது...')
                    : reviewEligibility.review
                      ? tx(locale, 'Update review', 'விமர்சனத்தைப் புதுப்பி')
                      : tx(locale, 'Submit review', 'விமர்சனத்தைச் சமர்ப்பி')}
                </button>
              </form>
            ) : user?.role === 'customer' ? (
              <p className="mt-3 rounded-xl bg-canvas p-4 text-sm text-muted">
                {tx(
                  locale,
                  'You can review this product after placing an order for it. Reviews are limited to verified purchases.',
                  'இந்தப் பொருளை ஆர்டர் செய்த பிறகு விமர்சனம் எழுதலாம். சரிபார்க்கப்பட்ட வாங்குதல்களுக்கு மட்டுமே விமர்சனம் அனுமதிக்கப்படுகிறது.'
                )}
              </p>
            ) : (
              <div className="mt-3 rounded-xl bg-canvas p-4 text-sm text-muted">
                <p>
                  {tx(
                    locale,
                    'Sign in with your customer account after purchasing this product to write a review.',
                    'இந்தப் பொருளை வாங்கிய பிறகு விமர்சனம் எழுத உங்கள் வாடிக்கையாளர் கணக்கில் உள்நுழையவும்.'
                  )}
                </p>
                {!user && (
                  <Link to={`/login?redirect=${encodeURIComponent(`/product/${product.id}#reviews`)}`} className="mt-3 inline-flex font-semibold text-brand hover:underline">
                    {tx(locale, 'Sign in to your account', 'உங்கள் கணக்கில் உள்நுழையவும்')}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold">
            {tx(locale, `More in ${categoryDisplayName}`, `${categoryDisplayName} பிரிவில் மேலும்`)}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 min-[350px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
