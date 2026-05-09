import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import {
  Menu, X, Sun, Moon, Globe, User, LogOut, LayoutDashboard, ChevronDown
} from 'lucide-react';
import Container from './Container';

export default function Header() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useThemeStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => {
    const newLang = i18n.language === 'en' ? 'bn' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('sui-suto-lang', newLang);
  };

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/booking', label: t('nav.booking') },
  ];

  const isActive = (path) => location.pathname === path;
  const isTransparent = location.pathname === '/' && !isScrolled;
  const headerTextColor = isTransparent ? 'rgba(255, 255, 255, 0.9)' : 'var(--text-primary)';
  const headerMutedColor = isTransparent ? 'rgba(255, 255, 255, 0.72)' : 'var(--text-secondary)';

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          !isTransparent
            ? 'py-4 shadow-sm'
            : 'py-6 lg:py-8'
        }`}
        style={{
          backgroundColor: isTransparent ? 'transparent' : 'var(--glass-bg)',
          backdropFilter: isTransparent ? 'none' : 'blur(20px)',
          WebkitBackdropFilter: isTransparent ? 'none' : 'blur(20px)',
          borderBottom: isTransparent ? 'none' : '1px solid var(--glass-border)',
        }}
      >
        <Container>
          <div className="w-full flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-maroon flex items-center justify-center shadow-lg group-hover:shadow-gold/30 transition-shadow">
                <span className="text-white font-serif font-bold text-lg">S</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-serif text-lg font-bold leading-tight gradient-text-gold">
                  Sui-Suto
                </h1>
                <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: isTransparent ? 'rgba(255, 255, 255, 0.68)' : 'var(--text-muted)' }}>
                  by Chandrima
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setProfileOpen(false)}
                  className={`relative py-2 text-xs font-serif tracking-[0.15em] uppercase transition-all duration-500 hover:text-gold ${
                    isActive(link.to)
                      ? 'text-gold'
                      : ''
                  }`}
                  style={{ color: isActive(link.to) ? '#D4AF37' : headerTextColor }}
                >
                  {link.label}
                  {isActive(link.to) && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-gold"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex shrink-0 items-center gap-1.5 xl:gap-2">
              {/* Language Toggle */}
              <button
                onClick={toggleLang}
                className="flex items-center gap-1.5 px-2 xl:px-3 py-1.5 text-xs font-serif tracking-widest uppercase transition-all duration-500 hover:text-gold"
                style={{ color: headerMutedColor }}
                aria-label="Toggle language"
              >
                <Globe size={14} />
                {i18n.language === 'en' ? 'বাং' : 'EN'}
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 transition-all duration-500 hover:text-gold"
                style={{ color: headerMutedColor }}
                aria-label="Toggle theme"
              >
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.div>
              </button>

              {/* Auth Section */}
              {isAuthenticated ? (
                <div className="relative hidden lg:block">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 hover:bg-maroon/10 border"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-maroon to-gold flex items-center justify-center">
                      <span className="text-white text-xs font-semibold">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {user?.name?.split(' ')[0]}
                    </span>
                    <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-52 rounded-xl shadow-xl border overflow-hidden glass"
                        style={{ borderColor: 'var(--border-color)' }}
                      >
                        <Link
                          to="/dashboard"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-maroon/10"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <LayoutDashboard size={16} />
                          {t('nav.dashboard')}
                        </Link>
                        <Link
                          to="/dashboard/profile"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-maroon/10"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <User size={16} />
                          {t('nav.profile')}
                        </Link>
                        <button
                          onClick={() => {
                            setProfileOpen(false);
                            logout();
                          }}
                          className="flex items-center gap-3 px-4 py-3 text-sm w-full transition-colors hover:bg-red-500/10 text-red-500"
                        >
                          <LogOut size={16} />
                          {t('nav.logout')}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="hidden lg:flex items-center gap-4 xl:gap-6 ml-2 xl:ml-4">
                  <Link
                    to="/login"
                    className="text-xs font-serif tracking-[0.15em] uppercase transition-all duration-500 hover:text-gold"
                    style={{ color: headerTextColor }}
                  >
                    {t('nav.login')}
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 xl:px-6 py-2.5 rounded-full text-xs font-serif tracking-[0.1em] uppercase text-black bg-gradient-to-r from-gold to-gold-light hover:scale-105 transition-transform duration-500 shadow-lg shadow-gold/20"
                  >
                    {t('nav.register')}
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-full transition-all hover:bg-maroon/10"
                style={{ color: 'var(--text-primary)' }}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </Container>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-[min(20rem,calc(100vw-2rem))] z-50 lg:hidden p-6 flex flex-col shadow-2xl"
              style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-xl font-bold gradient-text-gold">Menu</h2>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-full hover:bg-maroon/10"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex flex-col gap-1 flex-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.to)
                        ? 'bg-maroon/10 text-gold'
                        : 'hover:bg-maroon/5'
                    }`}
                    style={{ color: isActive(link.to) ? '#D4AF37' : 'var(--text-primary)' }}
                  >
                    {link.label}
                  </Link>
                ))}

                {isAuthenticated && (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-maroon/5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {t('nav.dashboard')}
                    </Link>
                    <Link
                      to="/dashboard/profile"
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-maroon/5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {t('nav.profile')}
                    </Link>
                  </>
                )}
              </nav>

              <div className="mt-auto pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
                {isAuthenticated ? (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut size={16} />
                    {t('nav.logout')}
                  </button>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="w-full text-center px-4 py-3 rounded-xl text-sm font-medium border transition-all hover:bg-maroon/5"
                      style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="w-full text-center px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-maroon to-maroon-light transition-all"
                    >
                      {t('nav.register')}
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
