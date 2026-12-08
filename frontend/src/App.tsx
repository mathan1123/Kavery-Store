import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import { StoreProvider } from './contexts/StoreContext';
import { StoreLayout } from './components/StoreLayout';
import { RequireAuth } from './components/RequireAuth';
import { AdminLayout } from './components/admin/AdminLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Terms } from './pages/Terms';
import { Privacy } from './pages/Privacy';
import { ShippingReturns } from './pages/ShippingReturns';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Favorites } from './pages/Favorites';
import { Checkout } from './pages/Checkout';
import { Login } from './pages/Login';
import { Account } from './pages/Account';
import { NotFound } from './pages/NotFound';
import { AdminLogin } from './pages/admin/AdminLogin';
import { Dashboard } from './pages/admin/Dashboard';
import { AdminProducts } from './pages/admin/AdminProducts';
import { ProductEditor } from './pages/admin/ProductEditor';
import { AdminCategories } from './pages/admin/AdminCategories';
import { AdminInventory } from './pages/admin/AdminInventory';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminCustomers } from './pages/admin/AdminCustomers';
import { AdminContent } from './pages/admin/AdminContent';

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <StoreProvider>
          <Toaster position="bottom-right" toastOptions={{ className: 'font-sans' }} />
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
        </StoreProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
