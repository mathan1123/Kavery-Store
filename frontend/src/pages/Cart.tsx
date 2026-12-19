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
import { localizeProductName, localizeVariantLabel, tx } from '../utils/localization';

export function Cart() {
  const { cartLines, cartCount, updateQty, removeFromCart, clearCart, user, locale } = useStore();
  useSeo(
    tx(locale, 'Shopping Cart', 'கடை வண்டி'),
    tx(
      locale,
      'Review your selected pack sizes, quantities and order total before checkout.',
      'செக்அவுட்டுக்கு முன் நீங்கள் தேர்ந்தெடுத்த பேக் அளவுகள், எண்ணிக்கை மற்றும் மொத்தத் தொகையைப் சரிபார்க்கவும்.'
    )
  );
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
          title={tx(locale, 'Your cart is empty', 'உங்கள் வண்டி காலியாக உள்ளது')}
          body={tx(
            locale,
            'Browse grains, millets, rice, spices, animal feed and daily essentials to start an order.',
            'ஆர்டரைத் தொடங்க தானியங்கள், சிறுதானியங்கள், அரிசி, மசாலா, கால்நடை தீவனம் மற்றும் அன்றாடப் பொருட்களைப் பாருங்கள்.'
          )}
          action={
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-strong"
            >
              {tx(locale, 'Browse catalogue', 'பட்டியலைப் பார்')} <ArrowRightIcon className="h-4 w-4" />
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
          <h1 className="font-display text-3xl font-extrabold tracking-tight">
            {tx(locale, 'Your cart', 'உங்கள் வண்டி')} ({cartCount})
          </h1>
          <p className="mt-1 text-sm text-muted">
            {tx(
              locale,
              'Review your items and pack sizes before proceeding to checkout.',
              'செக்அவுட்டுக்குச் செல்லும் முன் உங்கள் பொருட்கள் மற்றும் பேக் அளவுகளைச் சரிபார்க்கவும்.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-muted hover:text-danger"
        >
          {tx(locale, 'Clear cart', 'வண்டியை காலி செய்')}
        </button>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface px-4 shadow-soft sm:px-5">
          <AnimatePresence initial={false}>
            {cartLines.map((line) => {
              const displayName = localizeProductName(line.productId, line.product.name, locale);
              return (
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
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-[#F7FAF5]"
                  >
                    <img src={line.product.image} alt={displayName} className="h-full w-full object-cover" />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link to={`/product/${line.productId}`} className="font-display text-base font-bold text-ink hover:text-brand">
                      {displayName}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">
                      {tx(locale, 'Pack size', 'பேக் அளவு')}:{' '}
                      <span className="font-semibold text-ink">{localizeVariantLabel(line.variantLabel, locale)}</span> ·{' '}
                      {tx(locale, 'Unit price', 'அலகு விலை')}: {formatPrice(line.unitPrice)}
                    </p>
                    <p className="mt-1 text-xs text-emerald-700">
                      {tx(locale, `In stock (${line.variant.stock} available)`, `இருப்பில் உள்ளது (${line.variant.stock} கிடைக்கிறது)`)}
                    </p>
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
                    aria-label={tx(locale, `Remove ${displayName}`, `${displayName} நீக்கு`)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-rose-50 hover:text-danger"
                  >
                    <Trash2Icon className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.li>
              );
            })}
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
              {user?.role === 'customer'
                ? tx(locale, 'Proceed to checkout', 'செக்அவுட்டுக்குச் செல்க')
                : tx(locale, 'Sign in & proceed to checkout', 'உள்நுழைந்து செக்அவுட் செய்')}
              <ArrowRightIcon className="h-4 w-4" />
            </motion.button>
            <Link
              to="/shop"
              className="mt-3 flex h-10 w-full items-center justify-center rounded-full border border-line text-xs font-semibold text-ink transition-colors hover:border-brand"
            >
              {tx(locale, 'Continue shopping', 'வாங்குவதை தொடரவும்')}
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
