import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { ArrowRightIcon, ShoppingBagIcon, Trash2Icon, XIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { formatPrice } from '../utils/format';
import { QuantityStepper } from './QuantityStepper';
import { localizeProductName, localizeVariantLabel, tx } from '../utils/localization';
import { EASE_SMOOTH } from './MotionPrimitives';

export function CartDrawer() {
  const {
    cartLines,
    cartCount,
    cartDrawerOpen,
    subtotal,
    closeCartDrawer,
    updateQty,
    removeFromCart,
    user,
    locale
  } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCartDrawer();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [cartDrawerOpen, closeCartDrawer]);

  const handleCheckout = () => {
    closeCartDrawer();
    if (!user || user.role !== 'customer') {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  return createPortal(
    <AnimatePresence>
      {cartDrawerOpen && (
        <div className="fixed inset-0 isolate z-[110]">
          <motion.div
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCartDrawer}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={tx(locale, 'Shopping cart', 'கடை வண்டி')}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="fixed inset-y-0 right-0 z-10 flex w-full max-w-md flex-col bg-surface shadow-lift"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <ShoppingBagIcon className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-extrabold text-ink">{tx(locale, 'Your Cart', 'உங்கள் வண்டி')}</h2>
                  <p className="text-xs text-muted">
                    {cartCount} {locale === 'ta' ? 'பொருட்கள்' : cartCount === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCartDrawer}
                aria-label={tx(locale, 'Close cart drawer', 'வண்டியை மூடு')}
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-ink"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            {cartLines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <ShoppingBagIcon className="h-7 w-7" />
                </span>
                <p className="mt-4 font-display text-lg font-bold text-ink">
                  {tx(locale, 'Your cart is empty', 'உங்கள் வண்டி காலியாக உள்ளது')}
                </p>
                <p className="mt-1 max-w-xs text-xs text-muted">
                  {tx(
                    locale,
                    'Add grains, millets, heritage rice, spices, feed or essentials to get started.',
                    'தொடங்குவதற்கு தானியங்கள், சிறுதானியங்கள், பாரம்பரிய அரிசி, மசாலா, தீவனம் அல்லது அத்தியாவசியப் பொருட்களைச் சேர்க்கவும்.'
                  )}
                </p>
                <Link
                  to="/shop"
                  onClick={closeCartDrawer}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-strong"
                >
                  {tx(locale, 'Browse Catalogue', 'பட்டியலைப் பார்')} <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-5 py-2">
                  <AnimatePresence initial={false}>
                    {cartLines.map((line) => {
                      const displayName = localizeProductName(line.productId, line.product.name, locale);
                      return (
                      <motion.li
                        key={line.key}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
                        transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                        className="flex gap-3.5 py-4"
                      >
                        <Link
                          to={`/product/${line.productId}`}
                          onClick={closeCartDrawer}
                          className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-[#F7FAF5]"
                        >
                          <img src={line.product.image} alt={displayName} className="h-full w-full object-cover" />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${line.productId}`}
                              onClick={closeCartDrawer}
                              className="line-clamp-1 font-display text-sm font-bold text-ink hover:text-brand"
                            >
                              {displayName}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(line.key)}
                              aria-label={tx(locale, `Remove ${displayName}`, `${displayName} நீக்கு`)}
                              className="shrink-0 rounded p-1 text-muted hover:bg-rose-50 hover:text-danger"
                            >
                              <Trash2Icon className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="mt-0.5 text-xs text-muted">
                            {tx(locale, 'Pack', 'பேக்')}:{' '}
                            <span className="font-semibold text-ink">{localizeVariantLabel(line.variantLabel, locale)}</span> ·{' '}
                            {formatPrice(line.unitPrice)}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <QuantityStepper
                              size="sm"
                              value={line.qty}
                              max={line.variant.stock}
                              onChange={(next) => updateQty(line.key, next)}
                            />
                            <span className="font-display text-sm font-extrabold text-ink tabular-nums">
                              {formatPrice(line.lineTotal)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>

                {/* Sticky Footer */}
                <div className="border-t border-line bg-canvas p-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-muted">
                      {tx(locale, `Subtotal (${cartCount} items)`, `உள் தொகை (${cartCount} பொருட்கள்)`)}
                    </span>
                    <span className="font-display text-xl font-extrabold text-ink tabular-nums">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted">
                    {tx(
                      locale,
                      'Cash on Delivery & Online Payment available at checkout.',
                      'செக்அவுட்டில் டெலிவரியில் பணம் & ஆன்லைன் கட்டணம் கிடைக்கும்.'
                    )}
                  </p>

                  <div className="mt-4 grid gap-2.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCheckout}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-strong"
                    >
                      {user?.role === 'customer'
                        ? tx(locale, 'Proceed to Checkout', 'செக்அவுட்டுக்குச் செல்க')
                        : tx(locale, 'Sign in & Checkout', 'உள்நுழைந்து செக்அவுட் செய்')}
                      <ArrowRightIcon className="h-4 w-4" />
                    </motion.button>
                    <Link
                      to="/cart"
                      onClick={closeCartDrawer}
                      className="flex h-10 w-full items-center justify-center rounded-full border border-line bg-surface text-xs font-semibold text-ink transition-colors hover:border-brand"
                    >
                      {tx(locale, 'View Full Cart', 'முழு வண்டியைப் பார்')}
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
