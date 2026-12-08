import type { PackVariant, Product } from '../types/store';

export function getSellableVariants(product: Product): PackVariant[] {
  return (product.variants ?? []).filter((v) => v.price > 0);
}

export function getDefaultVariant(product: Product): PackVariant {
  const sellable = getSellableVariants(product);
  return (
    sellable.find((v) => v.stock > 0) ||
    sellable[0] ||
    product.variants[0] || { label: 'Standard', price: product.price, stock: 0 }
  );
}

export function getTotalStock(product: Product): number {
  return getSellableVariants(product).reduce((sum, v) => sum + Math.max(0, v.stock), 0);
}

export function isProductInStock(product: Product): boolean {
  return getSellableVariants(product).some((v) => v.stock > 0);
}

export function getStartingPrice(product: Product): number {
  const prices = getSellableVariants(product).map((v) => v.price);
  return prices.length ? Math.min(...prices) : product.price;
}
