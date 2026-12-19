import React from 'react';
import { useStore } from '../contexts/StoreContext';
import { formatPrice } from '../utils/format';
import { localizeProductName, localizeVariantLabel, tx } from '../utils/localization';
import type { CartLine } from '../types/store';

export function OrderSummary({
  showItems = false,
  children,
  lines: checkoutLines
}: {
  showItems?: boolean;
  children?: React.ReactNode;
  lines?: CartLine[];
}) {
  const { cartLines, subtotal, locale } = useStore();
  const lines = checkoutLines ?? cartLines;
  const summarySubtotal = checkoutLines ? lines.reduce((sum, line) => sum + line.lineTotal, 0) : subtotal;

  return (
    <div className="rounded-card border border-line bg-surface p-6 shadow-soft">
      <h2 className="font-display text-lg font-bold">{tx(locale, 'Order summary', 'ஆர்டர் சுருக்கம்')}</h2>

      {showItems && (
        <ul className="mt-5 flex flex-col gap-4">
          {lines.map((l) => (
            <li key={l.key} className="flex items-center gap-3">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-line bg-canvas">
                <img src={l.product.image} alt="" className="h-full w-full object-cover" />
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-white">
                  {l.qty}
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">
                  {localizeProductName(l.productId, l.product.name, locale)}
                </span>
                <span className="block text-xs text-muted">
                  {tx(locale, 'Pack', 'பேக்')}: {localizeVariantLabel(l.variantLabel, locale)}
                </span>
              </span>
              <span className="text-sm font-semibold">{formatPrice(l.lineTotal)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-5 flex flex-col gap-3 border-t border-line pt-5 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">{tx(locale, 'Items subtotal', 'பொருட்கள் உள் தொகை')}</dt>
          <dd className="font-medium">{formatPrice(summarySubtotal)}</dd>
        </div>

        <div className="flex justify-between border-t border-line pt-3 text-base">
          <dt className="font-semibold">{tx(locale, 'Total payable', 'மொத்த கட்டணம்')}</dt>
          <dd className="font-display text-xl font-extrabold text-brand-strong">{formatPrice(summarySubtotal)}</dd>
        </div>
      </dl>

      {children}
    </div>
  );
}
