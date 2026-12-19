import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BanknoteIcon,
  CheckCircle2Icon,
  CreditCardIcon,
  LockIcon,
  PackageIcon,
  PrinterIcon,
  ShieldCheckIcon,
  SmartphoneIcon
} from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../contexts/StoreContext';
import { OrderSummary } from '../components/OrderSummary';
import { FormField } from '../components/FormField';
import { formatDate, formatPrice } from '../utils/format';
import { useSeo } from '../utils/seo';
import {
  localizePaymentMethod,
  localizePaymentStatus,
  localizeProductName,
  localizeVariantLabel,
  tx
} from '../utils/localization';
import type { Order, PaymentMethod } from '../types/store';

export function Checkout() {
  const { user, cartLines, buyNowLine, createPaymentSession, placeOrder, updateProfile, locale } = useStore();
  useSeo(
    tx(locale, 'Checkout & Order Confirmation', 'செக்அவுட் & ஆர்டர் உறுதிப்படுத்தல்'),
    tx(
      locale,
      'Enter delivery address and choose Cash on Delivery or Online Payment.',
      'விநியோக முகவரியை உள்ளிட்டு டெலிவரியில் பணம் அல்லது ஆன்லைன் கட்டணத்தைத் தேர்ந்தெடுக்கவும்.'
    )
  );
  const [searchParams] = useSearchParams();
  const isBuyNow = searchParams.get('mode') === 'buy-now' && Boolean(buyNowLine);
  const checkoutLines = isBuyNow && buyNowLine ? [buyNowLine] : cartLines;
  const checkoutTotal = checkoutLines.reduce((sum, l) => sum + l.lineTotal, 0);

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(user?.city || 'Vangal, Karur');
  const [pincode, setPincode] = useState(user?.pincode || '639116');
  const [notes, setNotes] = useState('');
  const [saveAddress, setSaveAddress] = useState(true);
  const [payment, setPayment] = useState<PaymentMethod>('Cash on Delivery');
  const [gatewayChannel, setGatewayChannel] = useState<'UPI' | 'Card'>('UPI');

  const [submitting, setSubmitting] = useState(false);
  const [gatewayModal, setGatewayModal] = useState<{
    sessionId: string;
    mode: string;
    gatewayName: string;
    amount: number;
  } | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (confirmedOrder) {
    return (
      <div className="container-page max-w-2xl py-12">
        <div className="rounded-2xl border border-emerald-200 bg-surface p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-emerald-700">
              <CheckCircle2Icon className="h-8 w-8 shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">{tx(locale, 'Order Confirmed', 'ஆர்டர் உறுதி செய்யப்பட்டது')}</p>
                <h1 className="font-display text-2xl font-extrabold text-ink">{tx(locale, 'Thank you for your order!', 'உங்கள் ஆர்டருக்கு நன்றி!')}</h1>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-brand print:hidden"
            >
              <PrinterIcon className="h-3.5 w-3.5" /> {tx(locale, 'Print receipt', 'ரசீதை அச்சிடு')}
            </button>
          </div>

          <div className="mt-6 grid gap-4 rounded-xl border border-line bg-canvas p-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted">{tx(locale, 'Order ID', 'ஆர்டர் எண்')}</p>
              <p className="font-display text-lg font-extrabold text-brand-strong">{confirmedOrder.orderNumber}</p>
              <p className="text-[11px] text-muted">{formatDate(confirmedOrder.createdAt, locale)}</p>
            </div>
            <div>
              <p className="text-xs text-muted">{tx(locale, 'Payment method & status', 'கட்டண முறை & நிலை')}</p>
              <p className="font-semibold text-ink">
                {localizePaymentMethod(confirmedOrder.payment, locale)} · {localizePaymentStatus(confirmedOrder.paymentStatus, locale)}
              </p>
              {confirmedOrder.paymentReference && (
                <p className="text-[11px] text-muted">{tx(locale, 'Ref', 'குறிப்பு')}: {confirmedOrder.paymentReference}</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs text-muted">{tx(locale, 'Delivery address', 'விநியோக முகவரி')}</p>
              <p className="font-medium text-ink">
                {confirmedOrder.customerName} ({confirmedOrder.phone}) — {confirmedOrder.address}, {confirmedOrder.city}{' '}
                {confirmedOrder.pincode}
              </p>
            </div>
          </div>

          <ul className="mt-6 divide-y divide-line border-t border-line text-sm">
            {confirmedOrder.items.map((item, idx) => (
              <li key={idx} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold">{localizeProductName(item.productId, item.name, locale)}</p>
                  <p className="text-xs text-muted">
                    {tx(locale, 'Pack', 'பேக்')}: {localizeVariantLabel(item.variantLabel, locale)} × {item.qty}
                  </p>
                </div>
                <span className="font-semibold tabular-nums">{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
            <span className="font-semibold">{tx(locale, 'Total paid / payable', 'மொத்தத் தொகை')}</span>
            <span className="font-display text-xl font-extrabold text-brand-strong tabular-nums">
              {formatPrice(confirmedOrder.total)}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 print:hidden">
            <Link
              to="/account"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-strong"
            >
              <PackageIcon className="h-4 w-4" /> {tx(locale, 'Track order in account', 'கணக்கில் ஆர்டரைப் பார்')}
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand"
            >
              {tx(locale, 'Continue shopping', 'வாங்குவதை தொடரவும்')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (checkoutLines.length === 0) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="font-display text-2xl font-bold">{tx(locale, 'Your cart is empty', 'உங்கள் வண்டி காலியாக உள்ளது')}</h1>
        <p className="mt-2 text-sm text-muted">
          {tx(locale, 'Add items from the catalogue before checking out.', 'செக்அவுட் செய்வதற்கு முன் பட்டியலில் இருந்து பொருட்களைச் சேர்க்கவும்.')}
        </p>
        <Link to="/shop" className="mt-5 inline-flex rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white">
          {tx(locale, 'Browse catalogue', 'பட்டியலைப் பார்')}
        </Link>
      </div>
    );
  }

  const submitOrder = async (paymentReference?: string) => {
    setSubmitting(true);
    try {
      const order = await placeOrder(
        {
          customerName,
          phone,
          address,
          city,
          pincode,
          notes,
          payment,
          paymentReference
        },
        checkoutLines,
        isBuyNow
      );
      if (saveAddress && user?.role === 'customer') {
        try {
          await updateProfile({
            name: customerName.trim(),
            phone: phone.trim(),
            address: address.trim(),
            city: city.trim(),
            pincode: pincode.trim()
          });
        } catch {
          // non-blocking profile address save
        }
      }
      setGatewayModal(null);
      setConfirmedOrder(order);
      toast.success(
        tx(locale, `Order ${order.orderNumber} placed successfully`, `ஆர்டர் ${order.orderNumber} வெற்றிகரமாக பதிவு செய்யப்பட்டது`)
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not place order', 'ஆர்டரைப் பதிவு செய்ய முடியவில்லை'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      toast.error(
        tx(
          locale,
          'Please fill in your name, phone number and delivery address',
          'உங்கள் பெயர், தொலைபேசி எண் மற்றும் விநியோக முகவரியை உள்ளிடவும்'
        )
      );
      return;
    }

    if (payment === 'Online Payment') {
      setSubmitting(true);
      try {
        const session = await createPaymentSession(checkoutTotal);
        setGatewayModal(session);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : tx(locale, 'Payment gateway could not be started', 'கட்டண சேவையைத் தொடங்க முடியவில்லை')
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    await submitOrder();
  };

  return (
    <div className="container-page py-8 sm:py-10">
      {/* Real-world Checkout Step Indicator */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">{tx(locale, 'Checkout', 'செக்அவுட்')}</h1>
          <p className="mt-1 text-sm text-muted">
            {isBuyNow
              ? tx(locale, 'Express Buy Now checkout', 'விரைவு நேரடி கொள்முதல் செக்அவுட்')
              : tx(
                  locale,
                  'Enter your delivery details and choose your payment method.',
                  'உங்கள் விநியோக விவரங்களை உள்ளிட்டு கட்டண முறையைத் தேர்ந்தெடுக்கவும்.'
                )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold sm:gap-2">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-brand-strong">{tx(locale, '1. Items', '1. பொருட்கள்')}</span>
          <span className="text-muted">→</span>
          <span className="rounded-full bg-brand px-3 py-1 text-white">{tx(locale, '2. Address & Payment', '2. முகவரி & கட்டணம்')}</span>
          <span className="text-muted">→</span>
          <span className="rounded-full bg-canvas px-3 py-1 text-muted">{tx(locale, '3. Confirmation', '3. உறுதிப்படுத்தல்')}</span>
        </div>
      </div>

      <form onSubmit={handleCheckoutSubmit} className="grid items-start gap-8 lg:grid-cols-[1.45fr_1fr]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold">
              {tx(locale, 'Customer & delivery address', 'வாடிக்கையாளர் & விநியோக முகவரி')}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormField label={tx(locale, 'Full name', 'முழுப்பெயர்')} id="chk-name" required>
                <input
                  id="chk-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="input"
                  placeholder={tx(locale, 'Enter your full name', 'உங்கள் முழுப்பெயரை உள்ளிடவும்')}
                />
              </FormField>
              <FormField label={tx(locale, 'Phone / WhatsApp number', 'தொலைபேசி / வாட்ஸ்அப் எண்')} id="chk-phone" required>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input"
                  placeholder={tx(locale, 'e.g. 9876543210', 'எ.கா. 9876543210')}
                />
              </FormField>
              <div className="sm:col-span-2">
                <FormField label={tx(locale, 'Door no., street / village & landmark', 'வீட்டு எண், தெரு / கிராமம் & அடையாளம்')} id="chk-address" required>
                  <input
                    id="chk-address"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="input"
                    placeholder={tx(locale, 'e.g. Vangal Main Road, near Checkpost', 'எ.கா. வாங்கல் மெயின் ரோடு, செக்போஸ்ட் அருகில்')}
                  />
                </FormField>
              </div>
              <FormField label={tx(locale, 'Town / City', 'நகரம் / ஊர்')} id="chk-city" required>
                <input
                  id="chk-city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="input"
                />
              </FormField>
              <FormField label={tx(locale, 'Pincode', 'அஞ்சல் குறியீடு')} id="chk-pin">
                <input
                  id="chk-pin"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="input"
                  placeholder="639116"
                />
              </FormField>
              <div className="sm:col-span-2">
                <FormField label={tx(locale, 'Order note (optional)', 'ஆர்டர் குறிப்பு (விருப்பம்)')} id="chk-notes">
                  <input
                    id="chk-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="input"
                    placeholder={tx(locale, 'Any packing or delivery instruction', 'பேக்கிங் அல்லது டெலிவரி குறிப்புகள் ஏதேனும்')}
                  />
                </FormField>
              </div>
            </div>

            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-muted">
              <input
                type="checkbox"
                checked={saveAddress}
                onChange={(e) => setSaveAddress(e.target.checked)}
                className="h-4 w-4 rounded border-line text-brand focus:ring-brand"
              />
              {tx(
                locale,
                'Save this delivery address to my account for future orders',
                'எதிர்கால ஆர்டர்களுக்கு இந்த முகவரியை என் கணக்கில் சேமி'
              )}
            </label>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold">{tx(locale, 'Payment choice', 'கட்டண தேர்வு')}</h2>
            <p className="mt-1 text-xs text-muted">
              {tx(
                locale,
                'Choose Cash on Delivery or Online Payment (UPI / Card via payment gateway).',
                'டெலிவரியில் பணம் அல்லது ஆன்லைன் கட்டணம் (UPI / கார்டு) தேர்வு செய்யவும்.'
              )}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPayment('Cash on Delivery')}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                  payment === 'Cash on Delivery' ? 'border-brand bg-brand-soft/60' : 'border-line bg-canvas hover:border-brand/40'
                }`}
              >
                <BanknoteIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">{tx(locale, 'Cash on Delivery', 'டெலிவரியில் பணம்')}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {tx(locale, 'Pay in cash or UPI when your order arrives.', 'ஆர்டர் வரும்போது பணம் அல்லது UPI மூலம் செலுத்தவும்.')}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPayment('Online Payment')}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                  payment === 'Online Payment' ? 'border-brand bg-brand-soft/60' : 'border-line bg-canvas hover:border-brand/40'
                }`}
              >
                <CreditCardIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">{tx(locale, 'Online Payment', 'ஆன்லைன் கட்டணம்')}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {tx(locale, 'Pay securely via online payment gateway.', 'ஆன்லைன் கட்டண நுழைவாயில் மூலம் பாதுகாப்பாக செலுத்தவும்.')}
                  </p>
                </div>
              </button>
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-28">
          <OrderSummary showItems lines={checkoutLines}>
            <button
              type="submit"
              disabled={submitting}
              className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
            >
              <ShieldCheckIcon className="h-4 w-4" />
              {submitting
                ? tx(locale, 'Processing...', 'செயலாக்கப்படுகிறது...')
                : payment === 'Online Payment'
                  ? tx(locale, `Pay ${formatPrice(checkoutTotal)} online`, `ஆன்லைனில் ${formatPrice(checkoutTotal)} செலுத்து`)
                  : tx(locale, `Place COD order (${formatPrice(checkoutTotal)})`, `COD ஆர்டர் செய் (${formatPrice(checkoutTotal)})`)}
            </button>
          </OrderSummary>
        </div>
      </form>

      {gatewayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-lift">
            <div className="flex items-center gap-2 text-brand">
              <LockIcon className="h-5 w-5" />
              <h2 className="font-display text-lg font-bold text-ink">{gatewayModal.gatewayName}</h2>
            </div>
            <p className="mt-1 text-xs text-muted">
              {tx(locale, 'Session', 'அமர்வு')}: <span className="font-mono font-semibold text-ink">{gatewayModal.sessionId}</span> ·{' '}
              {tx(locale, 'Mode', 'முறை')}: {gatewayModal.mode}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGatewayChannel('UPI')}
                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                  gatewayChannel === 'UPI'
                    ? 'border-brand bg-brand-soft text-brand-strong'
                    : 'border-line bg-canvas text-ink'
                }`}
              >
                <SmartphoneIcon className="h-4 w-4" /> {tx(locale, 'UPI / QR', 'UPI / QR')}
              </button>
              <button
                type="button"
                onClick={() => setGatewayChannel('Card')}
                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                  gatewayChannel === 'Card'
                    ? 'border-brand bg-brand-soft text-brand-strong'
                    : 'border-line bg-canvas text-ink'
                }`}
              >
                <CreditCardIcon className="h-4 w-4" /> {tx(locale, 'Debit / Credit Card', 'டெபிட் / கிரெடிட் கார்டு')}
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-line bg-canvas p-4">
              <p className="text-xs text-muted">
                {tx(locale, `Amount to authorize (${gatewayChannel})`, `அனுமதிக்க வேண்டிய தொகை (${gatewayChannel})`)}
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-ink tabular-nums">
                {formatPrice(gatewayModal.amount)}
              </p>
              <p className="mt-2 text-xs text-muted">
                {tx(
                  locale,
                  `Payment gateway integration processes ${gatewayChannel} payments once live merchant credentials are configured.`,
                  `வணிகர் விவரங்கள் அமைக்கப்பட்டதும் ${gatewayChannel} கட்டணங்களை கட்டண நுழைவாயில் செயல்படுத்தும்.`
                )}
              </p>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() => submitOrder(gatewayModal.sessionId)}
                className="flex-1 rounded-full bg-brand py-2.5 text-sm font-semibold text-white hover:bg-brand-strong disabled:opacity-60"
              >
                {submitting
                  ? tx(locale, 'Confirming...', 'உறுதிப்படுத்தப்படுகிறது...')
                  : tx(locale, `Authorize ${formatPrice(gatewayModal.amount)} & place order`, `${formatPrice(gatewayModal.amount)} செலுத்தி ஆர்டர் செய்`)}
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => setGatewayModal(null)}
                className="rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-canvas"
              >
                {tx(locale, 'Cancel', 'ரத்து செய்')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
