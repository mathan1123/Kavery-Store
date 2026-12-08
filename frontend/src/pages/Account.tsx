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

export function Account() {
  useSeo('My Account & Order History', 'View your order history, order status and basic account details at Kavery Stores.');
  const { user, orders, products, wishlist, updateProfile, logout } = useStore();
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
      toast.error(error instanceof Error ? error.message : 'Could not update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">My account</h1>
          <p className="mt-1 text-sm text-muted">
            Signed in as <span className="font-semibold text-ink">{user?.email}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-danger hover:text-danger"
        >
          <LogOutIcon className="h-4 w-4" /> Sign out
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        {/* Basic Account Details */}
        <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft self-start">
          <div className="flex items-center gap-2">
            <UserCheckIcon className="h-5 w-5 text-brand" />
            <h2 className="font-display text-lg font-bold">Basic account details</h2>
          </div>
          <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
            <FormField label="Full name" id="acc-name">
              <input id="acc-name" required value={name} onChange={(e) => setName(e.target.value)} className="input" />
            </FormField>
            <FormField label="Phone number" id="acc-phone">
              <input id="acc-phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="input" />
            </FormField>
            <FormField label="Default delivery address" id="acc-address">
              <input id="acc-address" value={address} onChange={(e) => setAddress(e.target.value)} className="input" />
            </FormField>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField label="Town / City" id="acc-city">
                <input id="acc-city" value={city} onChange={(e) => setCity(e.target.value)} className="input" />
              </FormField>
              <FormField label="Pincode" id="acc-pin">
                <input id="acc-pin" value={pincode} onChange={(e) => setPincode(e.target.value)} className="input" />
              </FormField>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="h-10 w-full rounded-full bg-brand text-sm font-semibold text-white hover:bg-brand-strong disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save account details'}
            </button>
          </form>
        </section>

        {/* Order History */}
        <section>
          <h2 className="font-display text-xl font-bold">Order history ({orders.length})</h2>
          {orders.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                icon={PackageIcon}
                title="No orders placed yet"
                body="When you place an order, your Order ID, items and fulfilment status will appear here."
                action={
                  <Link to="/shop" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white">
                    Start shopping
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
                        Placed on {formatDate(order.createdAt)} · {order.payment} ({order.paymentStatus})
                      </p>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>

                  <ul className="mt-3 divide-y divide-line text-sm">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex flex-wrap items-center justify-between gap-2 py-2">
                        <span className="min-w-0">
                          <span className="font-medium text-ink">{item.name}</span>{' '}
                          <span className="text-xs text-muted">({item.variantLabel} × {item.qty})</span>
                          {order.status !== 'Cancelled' && (
                            <Link
                              to={`/product/${item.productId}#reviews`}
                              className="ml-2 inline-flex text-xs font-semibold text-brand hover:underline"
                            >
                              Write a review
                            </Link>
                          )}
                        </span>
                        <span className="font-semibold">{formatPrice(item.price * item.qty)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm">
                    <span className="text-xs text-muted">
                      Deliver to: {order.address}, {order.city} {order.pincode}
                    </span>
                    <span className="font-display text-base font-extrabold text-ink">
                      Total: {formatPrice(order.total)}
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
            Saved Favorites ({favoriteProducts.length})
          </h2>
          <Link to="/favorites" className="text-xs font-bold text-[#2A8A21] hover:underline">
            View all favorites →
          </Link>
        </div>

        {favoriteProducts.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-line bg-surface p-5 text-sm text-muted shadow-soft">
            No items saved to favorites yet. Tap the heart icon on any product to save it here.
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
