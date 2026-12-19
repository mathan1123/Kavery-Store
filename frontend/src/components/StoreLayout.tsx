import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { WhatsAppButton } from './WhatsAppButton';
import { PageTransition } from './PageTransition';
import { RouteLoading } from './RouteLoading';

export function StoreLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-canvas">
      <Navbar />
      <main className="flex-1">
        <PageTransition>
          <Suspense fallback={<RouteLoading />}>
            <Outlet />
          </Suspense>
        </PageTransition>
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppButton />
    </div>
  );
}
