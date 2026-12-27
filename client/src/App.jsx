import { Suspense, useEffect, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { Toaster } from 'react-hot-toast';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useShownLocation } from './hooks/useShownLocation';
import useAuthStore, { isStaff } from './store/authStore';
import useCartStore from './store/cartStore';
import useDockStore from './store/dockStore';
import useSettingsStore from './store/settingsStore';
import { inkOn } from './utils/colour';
import { pages, preloadAll } from './utils/pages';
import { prefetch, watchLinks } from './utils/prefetch';
import { shopRequest } from './utils/requests';
import { trackEvent } from './utils/track';
import ConfirmDialog from './components/ui/ConfirmDialog';
import ErrorBoundary from './components/ui/ErrorBoundary';
import Skeleton from './components/ui/Skeleton';
import Dock from './components/layout/Dock';
import Footer from './components/layout/Footer';
import TopBar from './components/layout/TopBar';
import Home from './pages/Home';
import Forbidden from './pages/Forbidden';
import NotFound from './pages/NotFound';

const {
  '/shop': Shop,
  '/product': ProductDetail,
  '/checkout': Checkout,
  '/social': Community,
  '/blog': Blog,
  '/article': BlogPost,
  '/about': About,
  '/help': Help,
  '/saved': Saved,
  '/careers': Careers,
  '/declaration': Declaration,
  '/login': Login,
  '/register': Register,
  '/forgot-password': ForgotPassword,
  '/reset-password': ResetPassword,
  '/profile': Profile,
  '/admin': AdminDashboard
} = pages;

const PageLoader = () => (
  <div className="shell min-h-screen py-8">
    <Skeleton className="h-[70vh]" />
  </div>
);

// Goes once. The router's own Navigate goes again on every render, and this page stays on
// screen until the next one is ready, so the two would chase each other for ever.
const Redirect = ({ to, state }) => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(to, { state, replace: true });
  }, []);

  return <PageLoader />;
};

const Protected = ({ staffOnly = false, children }) => {
  const { user, isAuthenticated, initialized } = useAuthStore();
  const location = useLocation();

  if (!initialized) return <PageLoader />;
  if (!isAuthenticated) return <Redirect to="/login" state={{ from: location.pathname }} />;
  if (staffOnly && !isStaff(user)) return <Redirect to="/forbidden" />;
  return children;
};

const toastOptions = {
  duration: 3000,
  style: { background: '#0b0b0c', color: '#ffffff', borderRadius: '999px', padding: '0.75rem 1.25rem', fontWeight: 600, boxShadow: '0 0 0 1px rgb(255 255 255 / 0.2), 0 10px 30px rgb(0 0 0 / 0.25)' },
  success: { iconTheme: { primary: 'var(--accent)', secondary: '#0b0b0c' } },
  error: { duration: 5000, iconTheme: { primary: '#ff8a80', secondary: '#0b0b0c' } }
};

const App = () => {
  const { shown: location, isChanging } = useShownLocation();
  const isDockOpen = useDockStore((state) => Boolean(state.panel));
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const initialized = useAuthStore((state) => state.initialized);
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const syncCart = useCartStore((state) => state.sync);
  const loadSettings = useSettingsStore((state) => state.load);
  const accent = useSettingsStore((state) => state.settings.accent);

  useEffect(() => initializeAuth(), [initializeAuth]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  useEffect(watchLinks, []);

  useEffect(() => {
    // Once things are quiet, gets the next pages ready, and the shop, where most people go first.
    const timer = setTimeout(() => {
      preloadAll();
      prefetch(shopRequest(new URLSearchParams()));
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (initialized) syncCart(userId);
  }, [initialized, userId, syncCart]);

  useLayoutEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--on-accent', inkOn(accent));
  }, [accent]);

  useEffect(() => {
    trackEvent('page_view');
  }, [location.pathname]);

  return (
    <>
      {isChanging && <div className="progress" role="progressbar" aria-label="Loading the page" />}
      <div inert={isDockOpen ? '' : undefined}>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-room">
          Skip to content
        </a>
        <TopBar />
        <main id="main" tabIndex={-1} className="min-h-[80vh] outline-none">
          <ErrorBoundary key={location.pathname}>
            <Suspense fallback={<PageLoader />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:slug" element={<ProductDetail key={location.pathname} />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/social" element={<Community />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost key={location.pathname} />} />
                <Route path="/about" element={<About />} />
                <Route path="/help" element={<Help />} />
                <Route path="/saved" element={<Saved />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/declaration" element={<Declaration />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/profile" element={<Protected><Profile /></Protected>} />
                <Route path="/admin" element={<Protected staffOnly><AdminDashboard /></Protected>} />
                <Route path="/forbidden" element={<Forbidden />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
      <Dock />
      <ConfirmDialog />
      {/* Outside the app's root, so that messages can be read and tapped over a dialog. */}
      {createPortal(<div data-stays=""><Toaster position="top-center" toastOptions={toastOptions} /></div>, document.body)}
    </>
  );
};

export default App;
