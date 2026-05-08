import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  MapPin, Phone, Mail, AtSign, MessageCircle,
  Heart, ExternalLink, Scissors, Share2
} from 'lucide-react';

const WHATSAPP_HIRING_LINK = 'https://wa.me/919999999999?text=Hi%2C%20I%20am%20interested%20in%20the%20tailor%20position%20at%20Sui-Suto';
const WHATSAPP_CONTACT = 'https://wa.me/919999999999';

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/booking', label: t('nav.booking') },
    { to: '/dashboard', label: t('nav.dashboard') },
  ];

  const services = [
    t('services.blouse'),
    t('services.kurti'),
    t('services.bridal'),
    t('services.alteration'),
    t('services.pickup'),
    t('services.consultation'),
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Hiring Banner */}
      <div className="bg-gradient-to-r from-maroon to-maroon-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-white">
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Scissors size={24} className="text-gold" />
              </motion.div>
              <div>
                <p className="font-serif text-lg font-bold">{t('footer.hiring')}</p>
                <p className="text-xs text-white/80">{t('footer.hiring_desc')}</p>
              </div>
            </div>
            <a
              href={WHATSAPP_HIRING_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-full text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-green-500/30 hover:scale-105"
            >
              <MessageCircle size={16} />
              {t('footer.hiring_cta')}
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        {/* Decorative gradient orbs */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-maroon/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-maroon flex items-center justify-center shadow-lg">
                  <span className="text-white font-serif font-bold text-lg">S</span>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold gradient-text-gold">Sui-Suto</h3>
                  <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)' }}>
                    by Chandrima
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                {t('footer.description')}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-maroon/10 hover:scale-110 border"
                  style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                >
                  <AtSign size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-maroon/10 hover:scale-110 border"
                  style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                >
                  <Share2 size={16} />
                </a>
                <a
                  href={WHATSAPP_CONTACT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-green-500/10 hover:scale-110 border"
                  style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                >
                  <MessageCircle size={16} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                {t('footer.quick_links')}
              </h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm transition-colors duration-300 hover:text-gold"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-serif text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                {t('footer.services')}
              </h4>
              <ul className="space-y-2.5">
                {services.map((service, i) => (
                  <li key={i}>
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                {t('footer.contact')}
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gold" />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {t('footer.address')}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="flex-shrink-0 text-gold" />
                  <a
                    href="tel:+919999999999"
                    className="text-sm transition-colors hover:text-gold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    +91 99999 99999
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} className="flex-shrink-0 text-gold" />
                  <a
                    href="mailto:contact@suisuto.com"
                    className="text-sm transition-colors hover:text-gold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    contact@suisuto.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* No Return Policy */}
          <div className="mt-12 p-4 rounded-xl border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-tertiary)' }}>
            <p className="text-xs text-center leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              ⚠️ {t('footer.no_return')}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t" style={{ borderColor: 'var(--border-color)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                © {currentYear} {t('brand')}. {t('footer.rights')}.
              </p>
              <div className="flex items-center gap-4">
                <Link to="/privacy" className="text-xs transition-colors hover:text-gold" style={{ color: 'var(--text-muted)' }}>
                  {t('footer.privacy')}
                </Link>
                <Link to="/terms" className="text-xs transition-colors hover:text-gold" style={{ color: 'var(--text-muted)' }}>
                  {t('footer.terms')}
                </Link>
              </div>
              <p className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                Made with <Heart size={12} className="text-rose fill-rose" /> — {t('footer.built_by')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
