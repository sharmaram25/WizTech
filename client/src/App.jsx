import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import useAuthStore, { isStaff } from './store/authStore';
import useCartStore from './store/cartStore';
import useDockStore from './store/dockStore';
import useSettingsStore from './store/settingsStore';
import { inkOn } from './utils/colour';
import { changePage } from './utils/motion';
import { pages, preloadPage } from './utils/pages';
import { trackEvent } from './utils/track';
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

// Where each page in the history was scrolled to.
const scrollPositions = new Map();

// The page on screen follows the address a moment later, so that the change can be
// animated and the scroll position set in one go. This covers links, buttons and the
// browser's own back and forward.
const useShownLocation = () => {
  const location = useLocation();
  const arrivedBy = useNavigationType();
  const [shown, setShown] = useState(location);
  const latest = useRef(location);
  latest.current = location;

  useLayoutEffect(() => {
    if (shown.key === location.key) return;

    if (shown.pathname === location.pathname) {
      setShown(location);
      return;
    }

    scrollPositions.set(shown.key, window.scrollY);
    preloadPage(location.pathname).then(() => {
      if (latest.current !== location) return;
      changePage(shown.pathname, location.pathname, () => {
        flushSync(() => setShown(location));
        window.scrollTo(0, arrivedBy === 'POP' ? scrollPositions.get(location.key) ?? 0 : 0);
        document.querySelector('main').focus({ preventScroll: true });
      });
    });
  }, [location, shown, arrivedBy]);

  return shown;
};

const App = () => {
  const location = useShownLocation();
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
      <Dock pathname={location.pathname} />
    </>
  );
};

export default App;
