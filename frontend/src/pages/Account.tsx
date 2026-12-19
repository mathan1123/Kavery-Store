import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, LogOutIcon, PackageIcon, UserCheckIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../contexts/StoreContext';
import { formatDate, formatPrice } from '../utils/format';
import { StatusBadge } from '../components/StatusBadge';
import { FormField } from '../components/FormField';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { useSeo } from '../utils/seo';
import {
  localizePaymentMethod,
  localizePaymentStatus,
  localizeProductName,
  localizeVariantLabel,
  tx
} from '../utils/localization';

export function Account() {
  const { user, orders, products, wishlist, updateProfile, logout, locale } = useStore();
  useSeo(
    tx(locale, 'My Account & Order History', 'என் கணக்கு & ஆர்டர் வரலாறு'),
    tx(
      locale,
      'View your order history, order status and basic account details at Kavery Stores.',
      'காவேரி ஸ்டோர்ஸில் உங்கள் ஆர்டர் வரலாறு, ஆர்டர் நிலை மற்றும் கணக்கு விவரங்களைப் பார்க்கவும்.'
    )
  );
  const favoriteProducts = products.filter((p) => wishlist.includes(p.id));

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(user?.city || '');
  const [pincode, setPincode] = useState(user?.pincode || '');
  const [saving, setSaving] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({ name, phone, address, city, pincode });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not update profile', 'சுயவிவரத்தைப் புதுப்பிக்க முடியவில்லை'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">{tx(locale, 'My account', 'என் கணக்கு')}</h1>
          <p className="mt-1 text-sm text-muted">
            {tx(locale, 'Signed in as', 'உள்நுழைந்துள்ள கணக்கு')}{' '}
            <span className="font-semibold text-ink">{user?.email}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-danger hover:text-danger"
        >
          <LogOutIcon className="h-4 w-4" /> {tx(locale, 'Sign out', 'வெளியேறு')}
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        {/* Basic Account Details */}
        <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft self-start">
          <div className="flex items-center gap-2">
            <UserCheckIcon className="h-5 w-5 text-brand" />
            <h2 className="font-display text-lg font-bold">{tx(locale, 'Basic account details', 'அடிப்படை கணக்கு விவரங்கள்')}</h2>
          </div>
          <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
            <FormField label={tx(locale, 'Full name', 'முழுப்பெயர்')} id="acc-name">
              <input id="acc-name" required value={name} onChange={(e) => setName(e.target.value)} className="input" />
            </FormField>
            <FormField label={tx(locale, 'Phone number', 'தொலைபேசி எண்')} id="acc-phone">
              <input id="acc-phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="input" />
            </FormField>
            <FormField label={tx(locale, 'Default delivery address', 'இயல்புநிலை விநியோக முகவரி')} id="acc-address">
              <input id="acc-address" value={address} onChange={(e) => setAddress(e.target.value)} className="input" />
            </FormField>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField label={tx(locale, 'Town / City', 'நகரம் / ஊர்')} id="acc-city">
                <input id="acc-city" value={city} onChange={(e) => setCity(e.target.value)} className="input" />
              </FormField>
              <FormField label={tx(locale, 'Pincode', 'அஞ்சல் குறியீடு')} id="acc-pin">
                <input id="acc-pin" value={pincode} onChange={(e) => setPincode(e.target.value)} className="input" />
              </FormField>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="h-10 w-full rounded-full bg-brand text-sm font-semibold text-white hover:bg-brand-strong disabled:opacity-60"
            >
              {saving ? tx(locale, 'Saving...', 'சேமிக்கப்படுகிறது...') : tx(locale, 'Save account details', 'கணக்கு விவரங்களைச் சேமி')}
            </button>
          </form>
        </section>

        {/* Order History */}
        <section>
          <h2 className="font-display text-xl font-bold">
            {tx(locale, 'Order history', 'ஆர்டர் வரலாறு')} ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                icon={PackageIcon}
                title={tx(locale, 'No orders placed yet', 'இன்னும் ஆர்டர்கள் எதுவும் இல்லை')}
                body={tx(
                  locale,
                  'When you place an order, your Order ID, items and fulfilment status will appear here.',
                  'நீங்கள் ஆர்டர் செய்தவுடன், உங்கள் ஆர்டர் எண், பொருட்கள் மற்றும் டெலிவரி நிலை இங்கே தோன்றும்.'
                )}
                action={
                  <Link to="/shop" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white">
                    {tx(locale, 'Start shopping', 'வாங்கத் தொடங்குங்கள்')}
                  </Link>
                }
              />
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {orders.map((order) => (
                <article key={order.id} className="rounded-2xl border border-line bg-surface p-5 shadow-soft">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                    <div>
                      <p className="font-display text-base font-extrabold text-brand-strong">{order.orderNumber}</p>
                      <p className="text-xs text-muted">
                        {tx(locale, 'Placed on', 'பதிவு செய்த தேதி')} {formatDate(order.createdAt, locale)} ·{' '}
                        {localizePaymentMethod(order.payment, locale)} ({localizePaymentStatus(order.paymentStatus, locale)})
                      </p>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>

                  <ul className="mt-3 divide-y divide-line text-sm">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex flex-wrap items-center justify-between gap-2 py-2">
                        <span className="min-w-0">
                          <span className="font-medium text-ink">{localizeProductName(item.productId, item.name, locale)}</span>{' '}
                          <span className="text-xs text-muted">
                            ({localizeVariantLabel(item.variantLabel, locale)} × {item.qty})
                          </span>
                          {order.status !== 'Cancelled' && (
                            <Link
                              to={`/product/${item.productId}#reviews`}
                              className="ml-2 inline-flex text-xs font-semibold text-brand hover:underline"
                            >
                              {tx(locale, 'Write a review', 'விமர்சனம் எழுதுங்கள்')}
                            </Link>
                          )}
                        </span>
                        <span className="font-semibold">{formatPrice(item.price * item.qty)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm">
                    <span className="text-xs text-muted">
                      {tx(locale, 'Deliver to', 'விநியோக முகவரி')}: {order.address}, {order.city} {order.pincode}
                    </span>
                    <span className="font-display text-base font-extrabold text-ink">
                      {tx(locale, 'Total', 'மொத்தம்')}: {formatPrice(order.total)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Saved Favorites */}
      <section className="mt-10 border-t border-line pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <HeartIcon className="h-5 w-5 fill-rose-500 text-rose-500" />
            {tx(locale, 'Saved Favorites', 'சேமித்த விருப்பங்கள்')} ({favoriteProducts.length})
          </h2>
          <Link to="/favorites" className="text-xs font-bold text-[#2A8A21] hover:underline">
            {tx(locale, 'View all favorites →', 'அனைத்து விருப்பங்களையும் பார் →')}
          </Link>
        </div>

        {favoriteProducts.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-line bg-surface p-5 text-sm text-muted shadow-soft">
            {tx(
              locale,
              'No items saved to favorites yet. Tap the heart icon on any product to save it here.',
              'இன்னும் விருப்பங்களில் பொருட்கள் எதுவும் சேமிக்கப்படவில்லை. இங்கே சேமிக்க எந்தப் பொருளிலும் இதய ஐகானைத் தட்டவும்.'
            )}
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 min-[350px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
