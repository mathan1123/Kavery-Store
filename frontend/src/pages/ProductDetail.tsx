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
  ShoppingBagIcon,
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
import type { ProductReview } from '../types/store';

interface ReviewEligibility {
  eligible: boolean;
  review: ProductReview | null;
}

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, categories, getProduct, addToCart, queueCartItem, startBuyNow, user, authLoading, isWishlisted, toggleWishlist } = useStore();
  const product = id ? getProduct(id) : undefined;
  const productId = product?.id;

  useSeo(
    product ? `${product.name}` : 'Product not found',
    product?.description || 'View pack variations, selling price and stock status at Kavery Stores.'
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
        <h1 className="font-display text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-sm text-muted">This item may currently be unavailable for online purchase.</p>
        <Link to="/shop" className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white">
          <ArrowLeftIcon className="h-4 w-4" /> Back to catalogue
        </Link>
      </div>
    );
  }

  const activeVariant =
    sellableVariants.find((v) => v.label === selectedLabel) || sellableVariants[0] || defaultVariant!;
  const inStock = activeVariant && activeVariant.stock > 0 && activeVariant.price > 0;
  const categoryObj = categories.find((c) => c.slug === product.category || c.id === product.category);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!inStock) return;
    if (!user || user.role !== 'customer') {
      if (queueCartItem(product.id, activeVariant.label, qty)) {
        toast.info('Please sign in with a customer account to add items to your cart');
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
      toast.success('Your review has been saved');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save your review');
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
        <Link to="/" className="hover:text-brand">Home</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-brand">
          {categoryObj?.name || product.category}
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-ink">{product.name}</span>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_SMOOTH }}
        className="grid gap-8 rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-8 lg:grid-cols-2 lg:gap-12"
      >
        <div className="group flex items-center justify-center rounded-2xl border border-line bg-[#F7FAF5] p-5 sm:p-8">
          <motion.img
            key={product.image}
            initial={{ opacity: 0.7, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: EASE_SMOOTH }}
            src={product.image}
            alt={product.name}
            className="max-h-64 w-full object-contain transition-transform duration-500 group-hover:scale-105 sm:max-h-80"
          />
        </div>

        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            {categoryObj?.name || product.category}
          </p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">
              {product.name}
            </h1>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label={isWishlisted(product.id) ? 'Remove from favorites' : 'Save to favorites'}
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
            {reviews.length ? `${averageRating.toFixed(1)} · ${reviews.length} review${reviews.length === 1 ? '' : 's'}` : 'No reviews yet'}
          </a>
          {product.unitNote && (
            <p className="mt-1 text-xs font-medium text-muted">{product.unitNote}</p>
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
                <CheckCircle2Icon className="h-3.5 w-3.5" /> In stock ({activeVariant.stock} available)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
                <AlertCircleIcon className="h-3.5 w-3.5" /> Out of stock
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold text-ink">Select pack / unit variation</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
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
                    className={`rounded-xl border px-3.5 py-2 text-left transition-all ${
                      selected
                        ? 'border-brand bg-brand-soft text-brand-strong shadow-sm'
                        : 'border-line bg-surface text-ink hover:border-brand/50'
                    }`}
                  >
                    <span className="block text-sm font-bold">{v.label}</span>
                    <span className="block text-xs text-muted">
                      {formatPrice(v.price)} {v.stock <= 0 ? '· Out of stock' : ''}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 space-y-4 border-t border-line pt-6">
            <div className="flex flex-wrap items-center gap-4">
              <QuantityStepper
                value={qty}
                max={Math.max(1, activeVariant.stock)}
                onChange={setQty}
              />
              <span className="text-xs text-muted">
                Line total:{' '}
                <strong className="font-display text-sm text-ink tabular-nums">
                  {formatPrice(activeVariant.price * qty)}
                </strong>
              </span>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.button
                type="button"
                disabled={!inStock}
                whileTap={inStock ? { scale: 0.96 } : undefined}
                onClick={handleAddToCart}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
              >
                {justAdded ? (
                  <>
                    <CheckIcon className="h-4 w-4" /> Added to cart
                  </>
                ) : (
                  <>
                    <ShoppingBagIcon className="h-4 w-4" />
                    {inStock ? 'Add to cart' : 'Out of stock'}
                  </>
                )}
              </motion.button>

              <motion.button
                type="button"
                disabled={!inStock}
                whileTap={inStock ? { scale: 0.96 } : undefined}
                onClick={handleBuyNow}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
              >
                Buy Now <ArrowRightIcon className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      <section id="reviews" className="mt-12 scroll-mt-24">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
            <h2 className="font-display text-xl font-extrabold">Product reviews</h2>
            <p className="mt-1 text-sm text-muted">
              {reviews.length
                ? `${averageRating.toFixed(1)} out of 5 · ${reviews.length} verified customer review${reviews.length === 1 ? '' : 's'}`
                : 'No reviews yet. Purchased this product? Be the first to share your experience.'}
            </p>

            {reviewsLoading ? (
              <p className="mt-5 text-sm text-muted">Loading reviews...</p>
            ) : reviewsError ? (
              <p role="alert" className="mt-5 text-sm text-danger">{reviewsError}</p>
            ) : reviews.length === 0 ? (
              <p className="mt-5 rounded-xl bg-canvas p-4 text-sm text-muted">Customer reviews will appear here.</p>
            ) : (
              <div className="mt-5 space-y-4">
                {reviews.map((review) => (
                  <article key={review.id} className="border-t border-line pt-4 first:border-0 first:pt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-ink">{review.customerName}</p>
                      <time className="text-xs text-muted" dateTime={review.createdAt}>{formatDate(review.createdAt)}</time>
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
              {reviewEligibility?.review ? 'Update your review' : 'Write a review'}
            </h2>
            {reviewsLoading ? (
              <p className="mt-3 text-sm text-muted">Checking your purchase...</p>
            ) : reviewEligibility?.eligible ? (
              <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                <div>
                  <p className="mb-2 text-sm font-semibold text-ink">Your rating</p>
                  <div className="flex items-center gap-1" role="radiogroup" aria-label="Your rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={reviewRating === star}
                        aria-label={`${star} star${star === 1 ? '' : 's'}`}
                        onClick={() => setReviewRating(star)}
                        className="rounded p-1 text-amber-500 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                      >
                        <StarIcon className={`h-7 w-7 ${star <= reviewRating ? 'fill-current' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <label htmlFor="product-review" className="block text-sm font-semibold text-ink">Your review</label>
                <textarea
                  id="product-review"
                  required
                  maxLength={1000}
                  rows={5}
                  value={reviewComment}
                  onChange={(event) => setReviewComment(event.target.value)}
                  placeholder="Share what you liked about this product..."
                  className="input min-h-32 resize-y"
                />
                <p className="text-right text-xs text-muted">{reviewComment.length}/1000</p>
                <button
                  type="submit"
                  disabled={reviewSaving || !reviewComment.trim()}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {reviewSaving ? 'Saving review...' : reviewEligibility.review ? 'Update review' : 'Submit review'}
                </button>
              </form>
            ) : user?.role === 'customer' ? (
              <p className="mt-3 rounded-xl bg-canvas p-4 text-sm text-muted">
                You can review this product after placing an order for it. Reviews are limited to verified purchases.
              </p>
            ) : (
              <div className="mt-3 rounded-xl bg-canvas p-4 text-sm text-muted">
                <p>Sign in with your customer account after purchasing this product to write a review.</p>
                {!user && (
                  <Link to={`/login?redirect=${encodeURIComponent(`/product/${product.id}#reviews`)}`} className="mt-3 inline-flex font-semibold text-brand hover:underline">
                    Sign in to your account
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold">More in {categoryObj?.name || product.category}</h2>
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
