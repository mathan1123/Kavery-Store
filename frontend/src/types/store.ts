export type CategoryId = string;

export interface PackVariant {
  label: string;
  price: number;
  stock: number;
}

export interface Product {
  id: string;
  _id?: string;
  name: string;
  category: CategoryId;
  description: string;
  unitNote?: string;
  image: string;
  variants: PackVariant[];
  price: number;
  published: boolean;
  featured: boolean;
  createdAt: string;
}

export type ProductInput = Omit<Product, 'id' | '_id' | 'createdAt' | 'price'>;

export interface Category {
  id: string;
  _id?: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  accentColor: string;
  order: number;
  active: boolean;
  featured: boolean;
  productCount?: number;
}

export type BannerPlacement = 'hero' | 'spotlight';
export type SpotlightTheme =
  | 'green'
  | 'amber'
  | 'forest'
  | 'emerald'
  | 'teal'
  | 'orange'
  | 'crimson'
  | 'indigo'
  | 'purple'
  | 'slate';

export interface HomeBanner {
  id: string;
  _id?: string;
  placement?: BannerPlacement;
  theme?: SpotlightTheme;
  title: string;
  titleTa?: string;
  subtitle: string;
  subtitleTa?: string;
  badge: string;
  badgeTa?: string;
  image: string;
  link: string;
  ctaLabel: string;
  ctaLabelTa?: string;
  order: number;
  active: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  productName?: string;
  variantLabel: string;
  qty: number;
}

export interface CartLine extends CartItem {
  product: Product;
  variant: PackVariant;
  unitPrice: number;
  lineTotal: number;
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Packed'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'Cash on Delivery' | 'Online Payment';
export type PaymentStatus = 'Pending' | 'Paid' | 'Failed';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  category: string;
  variantLabel: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  _id?: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode?: string;
  notes?: string;
  payment: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentReference?: string;
  items: OrderItem[];
  subtotal: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface ProductReview {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export type Role = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
  status?: 'active' | 'blocked';
  createdAt?: string;
}

export interface Customer extends User {
  orderCount: number;
  totalSpent: number;
  lastOrderDate?: string | null;
}

export interface CheckoutDetails {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  notes?: string;
  payment: PaymentMethod;
  paymentReference?: string;
}

export interface OrderSummary {
  totalOrders: number;
  totalRevenue: number;
  codOrders: number;
  onlineOrders: number;
  statusCounts: Record<OrderStatus, number>;
}
