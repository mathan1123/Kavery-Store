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
import type { Order, PaymentMethod } from '../types/store';

export function Checkout() {
  useSeo('Checkout & Order Confirmation', 'Enter delivery address and choose Cash on Delivery or Online Payment.');
  const { user, cartLines, buyNowLine, createPaymentSession, placeOrder, updateProfile } = useStore();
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
                <p className="text-xs font-bold uppercase tracking-wider">Order Confirmed</p>
                <h1 className="font-display text-2xl font-extrabold text-ink">Thank you for your order!</h1>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-brand print:hidden"
            >
              <PrinterIcon className="h-3.5 w-3.5" /> Print receipt
            </button>
          </div>

          <div className="mt-6 grid gap-4 rounded-xl border border-line bg-canvas p-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted">Order ID</p>
              <p className="font-display text-lg font-extrabold text-brand-strong">{confirmedOrder.orderNumber}</p>
              <p className="text-[11px] text-muted">{formatDate(confirmedOrder.createdAt)}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Payment method &amp; status</p>
              <p className="font-semibold text-ink">
                {confirmedOrder.payment} · {confirmedOrder.paymentStatus}
              </p>
              {confirmedOrder.paymentReference && (
                <p className="text-[11px] text-muted">Ref: {confirmedOrder.paymentReference}</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs text-muted">Delivery address</p>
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
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-muted">
                    Pack: {item.variantLabel} × {item.qty}
                  </p>
                </div>
                <span className="font-semibold tabular-nums">{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
            <span className="font-semibold">Total paid / payable</span>
            <span className="font-display text-xl font-extrabold text-brand-strong tabular-nums">
              {formatPrice(confirmedOrder.total)}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 print:hidden">
            <Link
              to="/account"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-strong"
            >
              <PackageIcon className="h-4 w-4" /> Track order in account
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (checkoutLines.length === 0) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="font-display text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted">Add items from the catalogue before checking out.</p>
        <Link to="/shop" className="mt-5 inline-flex rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white">
          Browse catalogue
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
      toast.success(`Order ${order.orderNumber} placed successfully`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not place order');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      toast.error('Please fill in your name, phone number and delivery address');
      return;
    }

    if (payment === 'Online Payment') {
      setSubmitting(true);
      try {
        const session = await createPaymentSession(checkoutTotal);
        setGatewayModal(session);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Payment gateway could not be started');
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
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Checkout</h1>
          <p className="mt-1 text-sm text-muted">
            {isBuyNow ? 'Express Buy Now checkout' : 'Enter your delivery details and choose your payment method.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold sm:gap-2">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-brand-strong">1. Items</span>
          <span className="text-muted">→</span>
          <span className="rounded-full bg-brand px-3 py-1 text-white">2. Address &amp; Payment</span>
          <span className="text-muted">→</span>
          <span className="rounded-full bg-canvas px-3 py-1 text-muted">3. Confirmation</span>
        </div>
      </div>

      <form onSubmit={handleCheckoutSubmit} className="grid items-start gap-8 lg:grid-cols-[1.45fr_1fr]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold">Customer &amp; delivery address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormField label="Full name" id="chk-name" required>
                <input
                  id="chk-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="input"
                  placeholder="Enter your full name"
                />
              </FormField>
              <FormField label="Phone / WhatsApp number" id="chk-phone" required>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input"
                  placeholder="e.g. 9876543210"
                />
              </FormField>
              <div className="sm:col-span-2">
                <FormField label="Door no., street / village & landmark" id="chk-address" required>
                  <input
                    id="chk-address"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="input"
                    placeholder="e.g. Vangal Main Road, near Checkpost"
                  />
                </FormField>
              </div>
              <FormField label="Town / City" id="chk-city" required>
                <input
                  id="chk-city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="input"
                />
              </FormField>
              <FormField label="Pincode" id="chk-pin">
                <input
                  id="chk-pin"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="input"
                  placeholder="639116"
                />
              </FormField>
              <div className="sm:col-span-2">
                <FormField label="Order note (optional)" id="chk-notes">
                  <input
                    id="chk-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="input"
                    placeholder="Any packing or delivery instruction"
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
              Save this delivery address to my account for future orders
            </label>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold">Payment choice</h2>
            <p className="mt-1 text-xs text-muted">
              Choose Cash on Delivery or Online Payment (UPI / Card via payment gateway).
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
                  <p className="font-display text-sm font-bold text-ink">Cash on Delivery</p>
                  <p className="mt-0.5 text-xs text-muted">Pay in cash or UPI when your order arrives.</p>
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
                  <p className="font-display text-sm font-bold text-ink">Online Payment</p>
                  <p className="mt-0.5 text-xs text-muted">Pay securely via online payment gateway.</p>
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
                ? 'Processing...'
                : payment === 'Online Payment'
                  ? `Pay ${formatPrice(checkoutTotal)} online`
                  : `Place COD order (${formatPrice(checkoutTotal)})`}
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
              Session: <span className="font-mono font-semibold text-ink">{gatewayModal.sessionId}</span> · Mode:{' '}
              {gatewayModal.mode}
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
                <SmartphoneIcon className="h-4 w-4" /> UPI / QR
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
                <CreditCardIcon className="h-4 w-4" /> Debit / Credit Card
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-line bg-canvas p-4">
              <p className="text-xs text-muted">Amount to authorize ({gatewayChannel})</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-ink tabular-nums">
                {formatPrice(gatewayModal.amount)}
              </p>
              <p className="mt-2 text-xs text-muted">
                Payment gateway integration processes {gatewayChannel} payments once live merchant credentials are configured.
              </p>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() => submitOrder(gatewayModal.sessionId)}
                className="flex-1 rounded-full bg-brand py-2.5 text-sm font-semibold text-white hover:bg-brand-strong disabled:opacity-60"
              >
                {submitting ? 'Confirming...' : `Authorize ${formatPrice(gatewayModal.amount)} & place order`}
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => setGatewayModal(null)}
                className="rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-canvas"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
