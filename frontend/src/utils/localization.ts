import type { OrderStatus, PaymentMethod, PaymentStatus } from '../types/store';
import type { StoreLocale } from './catalogTranslations';

export * from './catalogTranslations';

export function tx(locale: StoreLocale, en: string, ta: string): string {
  return locale === 'ta' ? ta : en;
}

type TranslationKey =
  | 'home'
  | 'shop'
  | 'about'
  | 'contact'
  | 'favorites'
  | 'cart'
  | 'search'
  | 'searchPlaceholder'
  | 'account'
  | 'signIn'
  | 'signOut'
  | 'adminDashboard'
  | 'orderHistory'
  | 'privacyPolicy'
  | 'terms'
  | 'shippingReturns'
  | 'quickLinks'
  | 'categories'
  | 'accountPolicies'
  | 'allProducts'
  | 'savedFavorites'
  | 'yourCart'
  | 'customerSignIn'
  | 'inStock'
  | 'outOfStock'
  | 'add'
  | 'decreaseQuantity'
  | 'increaseQuantity'
  | 'packSize'
  | 'viewAll'
  | 'featuredProducts'
  | 'featuredPicks'
  | 'shopByCategory'
  | 'shopNow'
  | 'allCategories'
  | 'allPackSizes'
  | 'inStockOnly'
  | 'clearFilters'
  | 'filters'
  | 'sortFeatured'
  | 'sortPriceLow'
  | 'sortPriceHigh'
  | 'sortName'
  | 'searchItems';

const translations: Record<TranslationKey, Record<StoreLocale, string>> = {
  home: { en: 'Home', ta: 'முகப்பு' },
  shop: { en: 'Shop', ta: 'கடை' },
  about: { en: 'About', ta: 'எங்களைப் பற்றி' },
  contact: { en: 'Contact', ta: 'தொடர்பு' },
  favorites: { en: 'Favorites', ta: 'விருப்பங்கள்' },
  cart: { en: 'Cart', ta: 'வண்டி' },
  search: { en: 'Search', ta: 'தேடல்' },
  searchPlaceholder: { en: 'Search groceries, grains, spices...', ta: 'மளிகை, தானியங்கள், மசாலா தேடுங்கள்...' },
  account: { en: 'Account', ta: 'கணக்கு' },
  signIn: { en: 'Sign in', ta: 'உள்நுழைவு' },
  signOut: { en: 'Sign out', ta: 'வெளியேறு' },
  adminDashboard: { en: 'Admin dashboard', ta: 'நிர்வாக முகப்பு' },
  orderHistory: { en: 'Order History', ta: 'ஆர்டர் வரலாறு' },
  privacyPolicy: { en: 'Privacy Policy', ta: 'தனியுரிமை கொள்கை' },
  terms: { en: 'Terms & Conditions', ta: 'விதிமுறைகள் & நிபந்தனைகள்' },
  shippingReturns: { en: 'Shipping & Returns', ta: 'டெலிவரி & திருப்பி அனுப்புதல்' },
  quickLinks: { en: 'Quick Links', ta: 'விரைவு இணைப்புகள்' },
  categories: { en: 'Categories', ta: 'வகைகள்' },
  accountPolicies: { en: 'Account & Policies', ta: 'கணக்கு & கொள்கைகள்' },
  allProducts: { en: 'All Store Products', ta: 'அனைத்து கடைப் பொருட்கள்' },
  savedFavorites: { en: 'Saved favorites', ta: 'சேமித்த விருப்பங்கள்' },
  yourCart: { en: 'Your cart', ta: 'உங்கள் வண்டி' },
  customerSignIn: { en: 'Customer sign in / register', ta: 'வாடிக்கையாளர் உள்நுழைவு / பதிவு' },
  inStock: { en: 'In Stock', ta: 'இருப்பில் உள்ளது' },
  outOfStock: { en: 'Out of Stock', ta: 'இருப்பில் இல்லை' },
  add: { en: 'Add', ta: 'சேர்' },
  decreaseQuantity: { en: 'Decrease quantity', ta: 'அளவைக் குறை' },
  increaseQuantity: { en: 'Increase quantity', ta: 'அளவை அதிகரி' },
  packSize: { en: 'Pack size', ta: 'பேக் அளவு' },
  viewAll: { en: 'View All', ta: 'அனைத்தையும் பார்' },
  featuredProducts: { en: 'Featured Products', ta: 'சிறப்பு பொருட்கள்' },
  featuredPicks: { en: 'Featured picks', ta: 'சிறப்பு தேர்வுகள்' },
  shopByCategory: { en: 'Shop by Category', ta: 'வகை வாரியாக வாங்குங்கள்' },
  shopNow: { en: 'Shop Now', ta: 'இப்போது வாங்குங்கள்' },
  allCategories: { en: 'All categories', ta: 'அனைத்து வகைகள்' },
  allPackSizes: { en: 'All pack sizes', ta: 'அனைத்து பேக் அளவுகள்' },
  inStockOnly: { en: 'In stock only', ta: 'இருப்பில் உள்ளவை மட்டும்' },
  clearFilters: { en: 'Clear filters', ta: 'வடிப்புகளை அழி' },
  filters: { en: 'Filters', ta: 'வடிப்புகள்' },
  sortFeatured: { en: 'Sort: Featured', ta: 'வரிசை: சிறப்பு' },
  sortPriceLow: { en: 'Price: Low to High', ta: 'விலை: குறைவு முதல் அதிகம்' },
  sortPriceHigh: { en: 'Price: High to Low', ta: 'விலை: அதிகம் முதல் குறைவு' },
  sortName: { en: 'Name: A to Z', ta: 'பெயர்: அ - ஃ' },
  searchItems: { en: 'Search items...', ta: 'பொருட்களைத் தேடுங்கள்...' }
};

export function t(key: TranslationKey, locale: StoreLocale): string {
  return translations[key][locale];
}

const orderStatusTa: Record<OrderStatus, string> = {
  Pending: 'நிலுவையில்',
  Confirmed: 'உறுதி செய்யப்பட்டது',
  Packed: 'பேக் செய்யப்பட்டது',
  Dispatched: 'அனுப்பப்பட்டது',
  Delivered: 'வழங்கப்பட்டது',
  Cancelled: 'ரத்து செய்யப்பட்டது'
};

export function localizeOrderStatus(status: OrderStatus, locale: StoreLocale): string {
  return locale === 'ta' ? orderStatusTa[status] || status : status;
}

const paymentMethodTa: Record<PaymentMethod, string> = {
  'Cash on Delivery': 'டெலிவரியில் பணம் (COD)',
  'Online Payment': 'ஆன்லைன் கட்டணம்'
};

export function localizePaymentMethod(method: PaymentMethod, locale: StoreLocale): string {
  return locale === 'ta' ? paymentMethodTa[method] || method : method;
}

const paymentStatusTa: Record<PaymentStatus, string> = {
  Pending: 'நிலுவையில்',
  Paid: 'செலுத்தப்பட்டது',
  Failed: 'தோல்வி'
};

export function localizePaymentStatus(status: PaymentStatus, locale: StoreLocale): string {
  return locale === 'ta' ? paymentStatusTa[status] || status : status;
}

export function localizeCustomerStatus(status: 'active' | 'blocked' | undefined, locale: StoreLocale): string {
  if (locale === 'en') return status || 'active';
  return status === 'blocked' ? 'தடுக்கப்பட்டது' : 'செயலில்';
}

export function localizeStoreName(locale: StoreLocale): string {
  return locale === 'ta' ? 'காவேரி ஸ்டோர்ஸ்' : 'Kavery Stores';
}

export function localizeStoreAddress(locale: StoreLocale): string {
  return locale === 'ta'
    ? 'வாங்கல் (அஞ்சல்), செக்போஸ்ட் அருகில், மண்மங்கலம் (வட்டம்), கரூர் (மாவட்டம்) - 639116'
    : 'Vangal (PO), near Checkpost, Manmangalam (TK), Karur (DT) - 639116';
}

export function localizeStoreLocation(locale: StoreLocale): string {
  return locale === 'ta' ? 'வாங்கல், கரூர்' : 'Vangal, Karur';
}
