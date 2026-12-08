import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, ShoppingBagIcon, Trash2Icon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { formatPrice } from '../utils/format';
import { QuantityStepper } from '../components/QuantityStepper';
import { OrderSummary } from '../components/OrderSummary';
import { EmptyState } from '../components/EmptyState';
import { EASE_SMOOTH } from '../components/MotionPrimitives';
import { useSeo } from '../utils/seo';

export function Cart() {
  useSeo('Shopping Cart', 'Review your selected pack sizes, quantities and order total before checkout.');
  const { cartLines, cartCount, updateQty, removeFromCart, clearCart, user } = useStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user || user.role !== 'customer') {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartLines.length === 0) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={ShoppingBagIcon}
          title="Your cart is empty"
          body="Browse grains, millets, rice, spices, animal feed and daily essentials to start an order."
          action={
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-strong"
            >
              Browse catalogue <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Your cart ({cartCount})</h1>
          <p className="mt-1 text-sm text-muted">Review your items and pack sizes before proceeding to checkout.</p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-muted hover:text-danger"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface px-4 shadow-soft sm:px-5">
          <AnimatePresence initial={false}>
            {cartLines.map((line) => (
              <motion.li
                key={line.key}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
                transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <Link
                    to={`/product/${line.productId}`}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-[#F7FAF5] p-2"
                  >
                    <img src={line.product.image} alt={line.product.name} className="h-full w-full object-contain" />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link to={`/product/${line.productId}`} className="font-display text-base font-bold text-ink hover:text-brand">
                      {line.product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">
                      Pack size: <span className="font-semibold text-ink">{line.variantLabel}</span> · Unit price:{' '}
                      {formatPrice(line.unitPrice)}
                    </p>
                    <p className="mt-1 text-xs text-emerald-700">In stock ({line.variant.stock} available)</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:flex-nowrap sm:justify-end sm:gap-4">
                  <QuantityStepper
                    size="sm"
                    value={line.qty}
                    max={line.variant.stock}
                    onChange={(next) => updateQty(line.key, next)}
                  />
                  <span className="min-w-[4.5rem] text-right font-display text-base font-bold tabular-nums">
                    {formatPrice(line.lineTotal)}
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeFromCart(line.key)}
                    aria-label={`Remove ${line.product.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-rose-50 hover:text-danger"
                  >
                    <Trash2Icon className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="lg:sticky lg:top-28">
          <OrderSummary>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCheckout}
              className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              {user?.role === 'customer' ? 'Proceed to checkout' : 'Sign in & proceed to checkout'}
              <ArrowRightIcon className="h-4 w-4" />
            </motion.button>
            <Link
              to="/shop"
              className="mt-3 flex h-10 w-full items-center justify-center rounded-full border border-line text-xs font-semibold text-ink transition-colors hover:border-brand"
            >
              Continue shopping
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
