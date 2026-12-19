import { format } from 'date-fns';
import type { StoreLocale } from './localization';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
});

const taDateFormatter = new Intl.DateTimeFormat('ta-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric'
});

export function formatPrice(value: number): string {
  return currency.format(value);
}

export function formatDate(iso: string, locale: StoreLocale = 'en'): string {
  const date = new Date(iso);
  if (locale === 'ta') {
    return taDateFormatter.format(date);
  }
  return format(date, 'dd MMM yyyy');
}
