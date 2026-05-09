import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useThemeStore } from './store/themeStore';
import { useAuthStore } from './store/authStore';
import './i18n';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ChatWidget from './components/chat/ChatWidget';
import ScrollToTop from './components/shared/ScrollToTop';

// Code-split heavy pages
const HomePage = lazy(() => import('./pages/HomePage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const OrderTrackingPage = lazy(() => import('./pages/OrderTrackingPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-maroon to-gold animate-pulse mb-3" />
        <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    </div>
  );
}

function App() {
  const { initTheme } = useThemeStore();
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    initTheme();
    checkAuth();
  }, [initTheme, checkAuth]);

  return (
    <Router>
      <ScrollToTop />
      <div className="sui-app min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <div className="sui-atelier-scene" aria-hidden="true">
          <span className="sui-loom sui-loom--one" />
          <span className="sui-loom sui-loom--two" />
          <span className="sui-thread sui-thread--one" />
          <span className="sui-thread sui-thread--two" />
        </div>
        <Header />
        <main className="sui-page flex-1">
          <Suspense fallback={<PageLoader />}>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/dashboard/*" element={<DashboardPage />} />
                <Route path="/orders/:id" element={<OrderTrackingPage />} />
                <Route path="/admin/*" element={<AdminPage />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;
