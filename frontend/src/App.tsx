import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import { StoreProvider } from './contexts/StoreContext';
import { StoreLayout } from './components/StoreLayout';
import { RouteLoading } from './components/RouteLoading';
import { RequireAuth } from './components/RequireAuth';
import { AdminLayout } from './components/admin/AdminLayout';

const Home = lazy(() => import('./pages/Home').then((module) => ({ default: module.Home })));
const About = lazy(() => import('./pages/About').then((module) => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Contact').then((module) => ({ default: module.Contact })));
const Terms = lazy(() => import('./pages/Terms').then((module) => ({ default: module.Terms })));
const Privacy = lazy(() => import('./pages/Privacy').then((module) => ({ default: module.Privacy })));
const ShippingReturns = lazy(() =>
  import('./pages/ShippingReturns').then((module) => ({ default: module.ShippingReturns }))
);
const Shop = lazy(() => import('./pages/Shop').then((module) => ({ default: module.Shop })));
const ProductDetail = lazy(() =>
  import('./pages/ProductDetail').then((module) => ({ default: module.ProductDetail }))
);
const Cart = lazy(() => import('./pages/Cart').then((module) => ({ default: module.Cart })));
const Favorites = lazy(() => import('./pages/Favorites').then((module) => ({ default: module.Favorites })));
const Checkout = lazy(() => import('./pages/Checkout').then((module) => ({ default: module.Checkout })));
const Login = lazy(() => import('./pages/Login').then((module) => ({ default: module.Login })));
const Account = lazy(() => import('./pages/Account').then((module) => ({ default: module.Account })));
const NotFound = lazy(() => import('./pages/NotFound').then((module) => ({ default: module.NotFound })));
const AdminLogin = lazy(() =>
  import('./pages/admin/AdminLogin').then((module) => ({ default: module.AdminLogin }))
);
const Dashboard = lazy(() =>
  import('./pages/admin/Dashboard').then((module) => ({ default: module.Dashboard }))
);
const AdminProducts = lazy(() =>
  import('./pages/admin/AdminProducts').then((module) => ({ default: module.AdminProducts }))
);
const ProductEditor = lazy(() =>
  import('./pages/admin/ProductEditor').then((module) => ({ default: module.ProductEditor }))
);
const AdminCategories = lazy(() =>
  import('./pages/admin/AdminCategories').then((module) => ({ default: module.AdminCategories }))
);
const AdminInventory = lazy(() =>
  import('./pages/admin/AdminInventory').then((module) => ({ default: module.AdminInventory }))
);
const AdminOrders = lazy(() =>
  import('./pages/admin/AdminOrders').then((module) => ({ default: module.AdminOrders }))
);
const AdminCustomers = lazy(() =>
  import('./pages/admin/AdminCustomers').then((module) => ({ default: module.AdminCustomers }))
);
const AdminContent = lazy(() =>
  import('./pages/admin/AdminContent').then((module) => ({ default: module.AdminContent }))
);

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <StoreProvider>
          <Toaster position="bottom-right" toastOptions={{ className: 'font-sans' }} />
          <Suspense fallback={<RouteLoading fullScreen />}>
            <Routes>
              <Route element={<StoreLayout />}>
                <Route index element={<Home />} />
                <Route path="shop" element={<Shop />} />
                <Route path="product/:id" element={<ProductDetail />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route path="terms" element={<Terms />} />
                <Route path="terms-and-conditions" element={<Terms />} />
                <Route path="privacy" element={<Privacy />} />
                <Route path="privacy-policy" element={<Privacy />} />
                <Route path="shipping-returns" element={<ShippingReturns />} />
                <Route path="login" element={<Login />} />
                <Route path="favorites" element={<Favorites />} />
                <Route path="cart" element={<Cart />} />
                <Route
                  path="checkout"
                  element={
                    <RequireAuth role="customer">
                      <Checkout />
                    </RequireAuth>
                  }
                />
                <Route
                  path="account"
                  element={
                    <RequireAuth role="customer">
                      <Account />
                    </RequireAuth>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Route>

              <Route path="admin/login" element={<AdminLogin />} />
              <Route
                path="admin"
                element={
                  <RequireAuth role="admin">
                    <AdminLayout />
                  </RequireAuth>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="products/new" element={<ProductEditor />} />
                <Route path="products/:id/edit" element={<ProductEditor />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="inventory" element={<AdminInventory />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="content" element={<AdminContent />} />
              </Route>
            </Routes>
          </Suspense>
        </StoreProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
