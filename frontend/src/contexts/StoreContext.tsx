import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { usePersistentState } from '../hooks/usePersistentState';
import { AUTH_EXPIRED_EVENT, apiRequest, getAuthToken, resolveProductImage, setAuthToken } from '../lib/api';
import { defaultBanners, defaultCategories, defaultProducts, defaultSpotlightBanners } from '../data/catalog';
import type {
  CartItem,
  CartLine,
  Category,
  CheckoutDetails,
  Customer,
  HomeBanner,
  Order,
  OrderStatus,
  OrderSummary,
  PackVariant,
  Product,
  ProductInput,
  Role,
  User
} from '../types/store';
import { localizeProductName, localizeVariantLabel, tx, type StoreLocale } from '../utils/localization';

type AuthResult = { ok: true } | { ok: false; error: string };
type ApiProduct = Product & { _id?: string; updatedAt?: string };
type ApiOrder = Order & { _id?: string; updatedAt?: string };
type ApiCategory = Category & { _id?: string };
type ApiBanner = HomeBanner & { _id?: string };
type AuthResponse = { token: string; user: User };

function normalizeProduct(p: ApiProduct): Product {
  return {
    ...p,
    id: p.id || p._id || '',
    image: resolveProductImage(p.image),
    variants: Array.isArray(p.variants) ? p.variants : [],
    published: p.published !== false,
    featured: Boolean(p.featured),
    createdAt: p.createdAt || p.updatedAt || new Date().toISOString()
  };
}

function normalizeCategory(c: ApiCategory): Category {
  return {
    ...c,
    id: c.slug || c.id || c._id || '',
    slug: c.slug || c.id || '',
    image: resolveProductImage(c.image)
  };
}

function normalizeBanner(b: ApiBanner): HomeBanner {
  return {
    ...b,
    id: b.id || b._id || '',
    placement: b.placement === 'spotlight' ? 'spotlight' : 'hero',
    theme: b.theme || 'green',
    image: resolveProductImage(b.image)
  };
}

function normalizeOrder(o: ApiOrder): Order {
  return {
    ...o,
    id: o.orderNumber || o.id || o._id || '',
    items: (o.items ?? []).map((item) => ({ ...item, image: resolveProductImage(item.image) })),
    createdAt: o.createdAt || o.updatedAt || new Date().toISOString()
  };
}

interface StoreContextValue {
  locale: StoreLocale;
  setLocale: (locale: StoreLocale) => void;
  products: Product[];
  adminProducts: Product[];
  productsLoading: boolean;
  getProduct: (id: string) => Product | undefined;
  refreshProducts: () => Promise<void>;
  addProduct: (input: ProductInput) => Promise<Product>;
  updateProduct: (id: string, input: ProductInput) => Promise<Product>;
  updateProductInventory: (
    id: string,
    patch: { variants?: PackVariant[]; published?: boolean; featured?: boolean }
  ) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;

  categories: Category[];
  categoriesLoading: boolean;
  addCategory: (input: Partial<Category>) => Promise<Category>;
  updateCategory: (id: string, input: Partial<Category>) => Promise<Category>;
  deleteCategory: (id: string) => Promise<void>;

  banners: HomeBanner[];
  adminBanners: HomeBanner[];
  addBanner: (input: Partial<HomeBanner>) => Promise<HomeBanner>;
  updateBanner: (id: string, input: Partial<HomeBanner>) => Promise<HomeBanner>;
  deleteBanner: (id: string) => Promise<void>;

  customers: Customer[];
  customersLoading: boolean;
  refreshCustomers: () => Promise<void>;
  updateCustomerStatus: (id: string, status: 'active' | 'blocked') => Promise<void>;

  orders: Order[];
  orderSummary: OrderSummary | null;
  refreshOrders: () => Promise<void>;
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<void>;
  createPaymentSession: (amount: number) => Promise<{ sessionId: string; mode: string; gatewayName: string; amount: number }>;
  placeOrder: (details: CheckoutDetails, checkoutLines?: CartLine[], isBuyNow?: boolean) => Promise<Order>;

  cartLines: CartLine[];
  cartCount: number;
  cartDrawerOpen: boolean;
  subtotal: number;
  total: number;
  getCartItemQty: (productId: string, variantLabel: string) => number;
  addToCart: (productId: string, variantLabel: string, qty?: number, options?: { openDrawer?: boolean; silent?: boolean }) => boolean;
  queueCartItem: (productId: string, variantLabel: string, qty?: number) => boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  buyNowLine: CartLine | null;
  startBuyNow: (productId: string, variantLabel: string, qty?: number) => boolean;
  clearBuyNow: () => void;

  wishlist: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string, productName?: string) => void;

  user: User | null;
  authLoading: boolean;
  login: (email: string, password: string, role: Role) => Promise<AuthResult>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<AuthResult>;
  updateProfile: (details: Partial<Pick<User, 'name' | 'phone' | 'address' | 'city' | 'pincode'>>) => Promise<void>;
  logout: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const KEY = 'kavery.v1.';
const PENDING_CART_KEY = `${KEY}pending-cart`;
const BUY_NOW_KEY = `${KEY}buy-now`;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<StoreLocale>(() => {
    const saved = localStorage.getItem('kavery.locale');
    return saved === 'ta' ? 'ta' : 'en';
  });
  const localeRef = useRef(locale);
  useEffect(() => {
    localeRef.current = locale;
    document.documentElement.lang = locale === 'ta' ? 'ta' : 'en';
  }, [locale]);
  const setLocale = useCallback((next: StoreLocale) => {
    localStorage.setItem('kavery.locale', next);
    localeRef.current = next;
    document.documentElement.lang = next === 'ta' ? 'ta' : 'en';
    setLocaleState(next);
  }, []);
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [adminProducts, setAdminProducts] = useState<Product[]>(defaultProducts);
  const [productsLoading, setProductsLoading] = useState(true);

  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const [banners, setBanners] = useState<HomeBanner[]>([...defaultBanners, ...defaultSpotlightBanners]);
  const [adminBanners, setAdminBanners] = useState<HomeBanner[]>([...defaultBanners, ...defaultSpotlightBanners]);

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [customersLoading, setCustomersLoading] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [orderSummary, setOrderSummary] = useState<OrderSummary | null>(null);

  const [carts, setCarts] = usePersistentState<Record<string, CartItem[]>>(`${KEY}carts`, {});
  const [wishlists, setWishlists] = usePersistentState<Record<string, string[]>>(`${KEY}wishlists`, {});
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(() => {
    try {
      const raw = sessionStorage.getItem(BUY_NOW_KEY);
      return raw ? (JSON.parse(raw) as CartItem) : null;
    } catch {
      return null;
    }
  });
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const customerKey = user?.role === 'customer' ? user.email.trim().toLowerCase() : null;
  const wishlistKey = user ? `${user.role}:${user.email.trim().toLowerCase()}` : 'guest';
  const wishlist = wishlists[wishlistKey] ?? [];
  const setWishlist = useCallback<React.Dispatch<React.SetStateAction<string[]>>>(
    (update) => {
      setWishlists((current) => {
        const currentWishlist = current[wishlistKey] ?? [];
        const nextWishlist = typeof update === 'function' ? update(currentWishlist) : update;
        return { ...current, [wishlistKey]: nextWishlist };
      });
    },
    [wishlistKey, setWishlists]
  );
  const activeCartKey = customerKey ?? 'guest';
  const cart = useMemo(() => carts[activeCartKey] ?? [], [activeCartKey, carts]);

  const setCart = useCallback<React.Dispatch<React.SetStateAction<CartItem[]>>>(
    (update) => {
      setCarts((current) => {
        const currentCart = current[activeCartKey] ?? [];
        const nextCart = typeof update === 'function' ? update(currentCart) : update;
        return { ...current, [activeCartKey]: nextCart };
      });
    },
    [activeCartKey, setCarts]
  );

  // Merge guest cart into customer cart seamlessly upon sign-in
  useEffect(() => {
    if (!customerKey) return;
    setCarts((current) => {
      const guestItems = current.guest ?? [];
      if (guestItems.length === 0) return current;
      const existing = [...(current[customerKey] ?? [])];
      for (const g of guestItems) {
        const idx = existing.findIndex((item) => item.key === g.key);
        if (idx >= 0) {
          existing[idx] = { ...existing[idx], qty: existing[idx].qty + g.qty };
        } else {
          existing.push(g);
        }
      }
      const next = { ...current, [customerKey]: existing };
      delete next.guest;
      return next;
    });
  }, [customerKey, setCarts]);

  const refreshProducts = useCallback(async () => {
    try {
      const list = await apiRequest<ApiProduct[]>('/products');
      setProducts(list.map(normalizeProduct));
    } catch {
      // keep fallback catalog if backend is unavailable
    } finally {
      setProductsLoading(false);
    }
  }, []);

  const refreshCategories = useCallback(async () => {
    try {
      const list = await apiRequest<ApiCategory[]>('/categories');
      if (list.length > 0) setCategories(list.map(normalizeCategory));
    } catch {
      // keep fallback categories
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  const refreshBanners = useCallback(async () => {
    try {
      const list = await apiRequest<ApiBanner[]>('/banners');
      setBanners(list.map(normalizeBanner));
    } catch {
      // keep fallback banners if offline
    }
  }, []);

  useEffect(() => {
    refreshProducts();
    refreshCategories();
    refreshBanners();
  }, [refreshProducts, refreshCategories, refreshBanners]);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      setAuthLoading(false);
      return;
    }
    apiRequest<{ user: User }>('/auth/me')
      .then((res) => setUser(res.user))
      .catch(() => {
        setAuthToken(null);
        setUser(null);
      })
      .finally(() => setAuthLoading(false));
  }, []);

  useEffect(() => {
    const clearExpiredSession = () => setUser(null);
    window.addEventListener(AUTH_EXPIRED_EVENT, clearExpiredSession);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, clearExpiredSession);
  }, []);

  const refreshOrders = useCallback(async () => {
    if (!user) {
      setOrders([]);
      setOrderSummary(null);
      return;
    }
    try {
      if (user.role === 'admin') {
        const [allOrders, summary] = await Promise.all([
          apiRequest<ApiOrder[]>('/orders'),
          apiRequest<OrderSummary>('/orders/summary')
        ]);
        setOrders(allOrders.map(normalizeOrder));
        setOrderSummary(summary);
      } else {
        const myOrders = await apiRequest<ApiOrder[]>('/orders/mine');
        setOrders(myOrders.map(normalizeOrder));
      }
    } catch {
      setOrders([]);
    }
  }, [user]);

  const refreshAdminData = useCallback(async () => {
    if (user?.role !== 'admin') return;
    try {
      const [prods, banns] = await Promise.all([
        apiRequest<ApiProduct[]>('/products/admin'),
        apiRequest<ApiBanner[]>('/banners/admin')
      ]);
      setAdminProducts(prods.map(normalizeProduct));
      setAdminBanners(banns.map(normalizeBanner));
    } catch {
      // ignore if offline
    }
  }, [user]);

  const refreshCustomers = useCallback(async () => {
    if (user?.role !== 'admin') {
      setCustomers([]);
      return;
    }
    setCustomersLoading(true);
    try {
      const list = await apiRequest<Customer[]>('/customers');
      setCustomers(list);
    } catch {
      setCustomers([]);
    } finally {
      setCustomersLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refreshOrders();
    if (user?.role === 'admin') {
      refreshCustomers();
      refreshAdminData();
    }
  }, [user, refreshOrders, refreshCustomers, refreshAdminData]);

  const getProduct = useCallback(
    (id: string) => products.find((p) => p.id === id) || adminProducts.find((p) => p.id === id),
    [products, adminProducts]
  );

  const addProduct = useCallback(
    async (input: ProductInput) => {
      const created = normalizeProduct(
        await apiRequest<ApiProduct>('/products', { method: 'POST', body: JSON.stringify(input) })
      );
      await Promise.all([refreshProducts(), refreshAdminData(), refreshCategories()]);
      return created;
    },
    [refreshProducts, refreshAdminData, refreshCategories]
  );

  const updateProduct = useCallback(
    async (id: string, input: ProductInput) => {
      const updated = normalizeProduct(
        await apiRequest<ApiProduct>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(input) })
      );
      await Promise.all([refreshProducts(), refreshAdminData(), refreshCategories()]);
      return updated;
    },
    [refreshProducts, refreshAdminData, refreshCategories]
  );

  const updateProductInventory = useCallback(
    async (id: string, patch: { variants?: PackVariant[]; published?: boolean; featured?: boolean }) => {
      const updated = normalizeProduct(
        await apiRequest<ApiProduct>(`/products/${id}/inventory`, {
          method: 'PATCH',
          body: JSON.stringify(patch)
        })
      );
      await Promise.all([refreshProducts(), refreshAdminData()]);
      return updated;
    },
    [refreshProducts, refreshAdminData]
  );

  const deleteProduct = useCallback(
    async (id: string) => {
      await apiRequest(`/products/${id}`, { method: 'DELETE' });
      await Promise.all([refreshProducts(), refreshAdminData(), refreshCategories()]);
    },
    [refreshProducts, refreshAdminData, refreshCategories]
  );

  const addCategory = useCallback(
    async (input: Partial<Category>) => {
      const created = normalizeCategory(
        await apiRequest<ApiCategory>('/categories', { method: 'POST', body: JSON.stringify(input) })
      );
      await refreshCategories();
      return created;
    },
    [refreshCategories]
  );

  const updateCategory = useCallback(
    async (id: string, input: Partial<Category>) => {
      const updated = normalizeCategory(
        await apiRequest<ApiCategory>(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(input) })
      );
      await refreshCategories();
      return updated;
    },
    [refreshCategories]
  );

  const deleteCategory = useCallback(
    async (id: string) => {
      await apiRequest(`/categories/${id}`, { method: 'DELETE' });
      await refreshCategories();
    },
    [refreshCategories]
  );

  const addBanner = useCallback(
    async (input: Partial<HomeBanner>) => {
      const created = normalizeBanner(
        await apiRequest<ApiBanner>('/banners', { method: 'POST', body: JSON.stringify(input) })
      );
      await Promise.all([refreshBanners(), refreshAdminData()]);
      return created;
    },
    [refreshBanners, refreshAdminData]
  );

  const updateBanner = useCallback(
    async (id: string, input: Partial<HomeBanner>) => {
      const updated = normalizeBanner(
        await apiRequest<ApiBanner>(`/banners/${id}`, { method: 'PUT', body: JSON.stringify(input) })
      );
      await Promise.all([refreshBanners(), refreshAdminData()]);
      return updated;
    },
    [refreshBanners, refreshAdminData]
  );

  const deleteBanner = useCallback(
    async (id: string) => {
      await apiRequest(`/banners/${id}`, { method: 'DELETE' });
      await Promise.all([refreshBanners(), refreshAdminData()]);
    },
    [refreshBanners, refreshAdminData]
  );

  const updateCustomerStatus = useCallback(
    async (id: string, status: 'active' | 'blocked') => {
      await apiRequest(`/customers/${id}`, { method: 'PUT', body: JSON.stringify({ status }) });
      await refreshCustomers();
    },
    [refreshCustomers]
  );

  const resolveCartLine = useCallback(
    (item: CartItem): CartLine | null => {
      const product = products.find(
        (p) => p.id === item.productId || (item.productName && p.name === item.productName)
      );
      if (!product) return null;
      const variant = product.variants.find((v) => v.label === item.variantLabel && v.price > 0);
      if (!variant) return null;
      const safeQty = Math.min(Math.max(1, item.qty), Math.max(1, variant.stock));
      return {
        ...item,
        productId: product.id,
        productName: product.name,
        qty: safeQty,
        product,
        variant,
        unitPrice: variant.price,
        lineTotal: Math.round(variant.price * safeQty * 100) / 100
      };
    },
    [products]
  );

  const cartLines = useMemo<CartLine[]>(() => {
    const lines: CartLine[] = [];
    for (const item of cart) {
      const resolved = resolveCartLine(item);
      if (resolved) lines.push(resolved);
    }
    return lines;
  }, [cart, resolveCartLine]);

  const buyNowLine = useMemo<CartLine | null>(
    () => (buyNowItem ? resolveCartLine(buyNowItem) : null),
    [buyNowItem, resolveCartLine]
  );

  const cartCount = useMemo(() => cartLines.reduce((sum, l) => sum + l.qty, 0), [cartLines]);
  const subtotal = useMemo(
    () => Math.round(cartLines.reduce((sum, l) => sum + l.lineTotal, 0) * 100) / 100,
    [cartLines]
  );
  const total = subtotal;

  const productsRef = useRef(products);
  productsRef.current = products;
  const cartRef = useRef(cart);
  cartRef.current = cart;

  const getCartItemQty = useCallback(
    (productId: string, variantLabel: string) => {
      const product = productsRef.current.find((p) => p.id === productId);
      return (
        cartRef.current.find(
          (c) =>
            c.variantLabel === variantLabel &&
            (c.productId === productId || (product && c.productName === product.name))
        )?.qty ?? 0
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cart]
  );

  const addToCart = useCallback(
    (
      productId: string,
      variantLabel: string,
      qty = 1,
      options: { openDrawer?: boolean; silent?: boolean } = {}
    ): boolean => {
      const product = productsRef.current.find((p) => p.id === productId);
      const variant = product?.variants.find((v) => v.label === variantLabel && v.price > 0);
      if (!product || !variant) return false;
      if (variant.stock <= 0) {
        const loc = localeRef.current;
        const pName = localizeProductName(product.id, product.name, loc);
        const vLabel = localizeVariantLabel(variantLabel, loc);
        toast.error(
          tx(loc, `${pName} (${vLabel}) is currently out of stock`, `${pName} (${vLabel}) தற்போது இருப்பில் இல்லை`)
        );
        return false;
      }

      const key = `${product.id}::${variantLabel}`;
      const existing = cartRef.current.find(
        (c) => c.key === key || (c.productName === product.name && c.variantLabel === variantLabel)
      );
      const nextQty = Math.min(variant.stock, (existing?.qty ?? 0) + qty);
      if (existing && nextQty === existing.qty) {
        const loc = localeRef.current;
        toast.info(
          tx(
            loc,
            `Maximum available stock (${variant.stock}) is already in your cart`,
            `கிடைக்கும் அதிகபட்ச இருப்பு (${variant.stock}) ஏற்கனவே உங்கள் வண்டியில் உள்ளது`
          )
        );
        return false;
      }

      setCart((current) => {
        const hit = current.find(
          (c) => c.key === key || (c.productName === product.name && c.variantLabel === variantLabel)
        );
        if (hit) {
          return current.map((c) =>
            c.key === hit.key
              ? { ...c, key, productId: product.id, productName: product.name, qty: Math.min(variant.stock, c.qty + qty) }
              : c
          );
        }
        return [
          ...current,
          { key, productId: product.id, productName: product.name, variantLabel, qty: Math.min(variant.stock, qty) }
        ];
      });

      if (options.openDrawer !== false) {
        setCartDrawerOpen(true);
      }
      if (!options.silent) {
        const loc = localeRef.current;
        const pName = localizeProductName(product.id, product.name, loc);
        const vLabel = localizeVariantLabel(variantLabel, loc);
        toast.success(tx(loc, `Added ${pName} (${vLabel}) to cart`, `${pName} (${vLabel}) வண்டியில் சேர்க்கப்பட்டது`));
      }
      return true;
    },
    [setCart]
  );

  const queueCartItem = useCallback((productId: string, variantLabel: string, qty = 1): boolean => {
    const product = productsRef.current.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.label === variantLabel && v.price > 0);
    if (!product || !variant || variant.stock <= 0) {
      const loc = localeRef.current;
      const pName = product ? localizeProductName(product.id, product.name, loc) : tx(loc, 'Item', 'பொருள்');
      const vLabel = localizeVariantLabel(variantLabel, loc);
      toast.error(tx(loc, `${pName} (${vLabel}) is currently out of stock`, `${pName} (${vLabel}) தற்போது இருப்பில் இல்லை`));
      return false;
    }
    try {
      sessionStorage.setItem(
        PENDING_CART_KEY,
        JSON.stringify({ productId: product.id, productName: product.name, variantLabel, qty })
      );
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    if (user?.role !== 'customer' || productsLoading) return;
    let raw: string | null = null;
    try {
      raw = sessionStorage.getItem(PENDING_CART_KEY);
    } catch {
      return;
    }
    if (!raw) return;
    try {
      const pending = JSON.parse(raw) as {
        productId?: string;
        productName?: string;
        variantLabel?: string;
        qty?: number;
      };
      const matched = productsRef.current.find(
        (p) => p.id === pending.productId || (pending.productName && p.name === pending.productName)
      );
      if (matched && pending.variantLabel) {
        sessionStorage.removeItem(PENDING_CART_KEY);
        const onCartPage = window.location.pathname === '/cart';
        addToCart(matched.id, pending.variantLabel, pending.qty ?? 1, { openDrawer: !onCartPage });
      }
    } catch {
      sessionStorage.removeItem(PENDING_CART_KEY);
    }
  }, [user, productsLoading, addToCart]);

  const startBuyNow = useCallback((productId: string, variantLabel: string, qty = 1): boolean => {
    const product = productsRef.current.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.label === variantLabel && v.price > 0);
    if (!product || !variant || variant.stock <= 0) {
      toast.error(
        tx(localeRef.current, 'Selected pack size is currently out of stock', 'தேர்ந்தெடுக்கப்பட்ட பேக் அளவு தற்போது இருப்பில் இல்லை')
      );
      return false;
    }
    const item: CartItem = {
      key: `${product.id}::${variantLabel}`,
      productId: product.id,
      productName: product.name,
      variantLabel,
      qty: Math.min(variant.stock, Math.max(1, qty))
    };
    setBuyNowItem(item);
    try {
      sessionStorage.setItem(BUY_NOW_KEY, JSON.stringify(item));
    } catch {
      // ignore storage errors
    }
    setCartDrawerOpen(false);
    return true;
  }, []);

  const clearBuyNow = useCallback(() => {
    setBuyNowItem(null);
    try {
      sessionStorage.removeItem(BUY_NOW_KEY);
    } catch {
      // ignore
    }
  }, []);

  const openCartDrawer = useCallback(() => setCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setCartDrawerOpen(false), []);

  const updateQty = useCallback(
    (key: string, qty: number) => {
      if (qty <= 0) {
        setCart((current) => current.filter((c) => c.key !== key));
        return;
      }
      setCart((current) =>
        current.map((c) => {
          if (c.key !== key) return c;
          const product = productsRef.current.find((p) => p.id === c.productId);
          const maxStock = product?.variants.find((v) => v.label === c.variantLabel)?.stock ?? 99;
          return { ...c, qty: Math.min(maxStock, qty) };
        })
      );
    },
    [setCart]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((current) => current.filter((c) => c.key !== key));
    },
    [setCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const createPaymentSession = useCallback(async (amount: number) => {
    return apiRequest<{ sessionId: string; mode: string; gatewayName: string; amount: number }>(
      '/orders/payment-session',
      { method: 'POST', body: JSON.stringify({ amount }) }
    );
  }, []);

  const placeOrder = useCallback(
    async (details: CheckoutDetails, checkoutLines?: CartLine[], isBuyNow = false): Promise<Order> => {
      const lines = checkoutLines ?? cartLines;
      const created = normalizeOrder(
        await apiRequest<ApiOrder>('/orders', {
          method: 'POST',
          body: JSON.stringify({
            customerName: details.customerName,
            phone: details.phone,
            address: details.address,
            city: details.city,
            pincode: details.pincode,
            notes: details.notes,
            payment: details.payment,
            paymentReference: details.paymentReference,
            items: lines.map((l) => ({
              productId: l.productId,
              productName: l.product.name,
              variantLabel: l.variantLabel,
              qty: l.qty
            }))
          })
        })
      );

      setOrders((current) => [created, ...current]);
      if (isBuyNow) {
        clearBuyNow();
      } else {
        const orderedKeys = new Set(lines.map((l) => l.key));
        setCart((current) => current.filter((item) => !orderedKeys.has(item.key)));
      }
      setCartDrawerOpen(false);
      await refreshProducts();
      return created;
    },
    [cartLines, clearBuyNow, setCart, refreshProducts]
  );

  const updateOrderStatus = useCallback(
    async (id: string, status: OrderStatus) => {
      const updated = normalizeOrder(
        await apiRequest<ApiOrder>(`/orders/${id}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status })
        })
      );
      setOrders((current) => current.map((o) => (o.id === id ? updated : o)));
      await refreshOrders();
    },
    [refreshOrders]
  );

  const login = useCallback(async (email: string, password: string, role: Role): Promise<AuthResult> => {
    try {
      const res = await apiRequest<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      if (role === 'admin' && res.user.role !== 'admin') {
        return { ok: false, error: 'This account does not have store admin access.' };
      }
      if (role === 'customer' && res.user.role === 'admin') {
        return { ok: false, error: 'Please sign in via Store Staff Admin Login.' };
      }
      setAuthToken(res.token);
      setUser(res.user);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error instanceof Error ? error.message : 'Login failed' };
    }
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string, phone = ''): Promise<AuthResult> => {
      try {
        const res = await apiRequest<AuthResponse>('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name, email, password, phone })
        });
        setAuthToken(res.token);
        setUser(res.user);
        return { ok: true };
      } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : 'Registration failed' };
      }
    },
    []
  );

  const updateProfile = useCallback(
    async (details: Partial<Pick<User, 'name' | 'phone' | 'address' | 'city' | 'pincode'>>) => {
      const res = await apiRequest<{ user: User }>('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(details)
      });
      setUser(res.user);
      toast.success(tx(localeRef.current, 'Account details updated', 'கணக்கு விவரங்கள் புதுப்பிக்கப்பட்டன'));
    },
    []
  );

  const logout = useCallback(() => {
    setAuthToken(null);
    setUser(null);
    setCartDrawerOpen(false);
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlist((current) => {
        const loc = localeRef.current;
        const p = productsRef.current.find((item) => item.id === productId);
        const displayName = p
          ? localizeProductName(p.id, p.name, loc)
          : productName
            ? localizeProductName(productId, productName, loc)
            : undefined;
        const exists = current.includes(productId);
        if (exists) {
          toast.success(
            displayName
              ? tx(loc, `Removed ${displayName} from favorites`, `${displayName} விருப்பங்களிலிருந்து நீக்கப்பட்டது`)
              : tx(loc, 'Removed from favorites', 'விருப்பங்களிலிருந்து நீக்கப்பட்டது')
          );
          return current.filter((id) => id !== productId);
        }
        toast.success(
          displayName
            ? tx(loc, `Saved ${displayName} to favorites`, `${displayName} விருப்பங்களில் சேமிக்கப்பட்டது`)
            : tx(loc, 'Saved to favorites', 'விருப்பங்களில் சேமிக்கப்பட்டது')
        );
        return [...current, productId];
      });
    },
    [setWishlist]
  );

  const value: StoreContextValue = {
    locale,
    setLocale,
    products,
    adminProducts,
    productsLoading,
    getProduct,
    refreshProducts,
    addProduct,
    updateProduct,
    updateProductInventory,
    deleteProduct,
    categories,
    categoriesLoading,
    addCategory,
    updateCategory,
    deleteCategory,
    banners,
    adminBanners,
    addBanner,
    updateBanner,
    deleteBanner,
    customers,
    customersLoading,
    refreshCustomers,
    updateCustomerStatus,
    orders,
    orderSummary,
    refreshOrders,
    updateOrderStatus,
    createPaymentSession,
    placeOrder,
    cartLines,
    cartCount,
    cartDrawerOpen,
    subtotal,
    total,
    getCartItemQty,
    addToCart,
    queueCartItem,
    openCartDrawer,
    closeCartDrawer,
    updateQty,
    removeFromCart,
    clearCart,
    buyNowLine,
    startBuyNow,
    clearBuyNow,
    wishlist,
    isWishlisted,
    toggleWishlist,
    user,
    authLoading,
    login,
    register,
    updateProfile,
    logout
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
