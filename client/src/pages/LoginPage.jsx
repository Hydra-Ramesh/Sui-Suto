import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { Eye, EyeOff, Mail, Phone, Lock } from 'lucide-react';
import { FloatingOrb } from '../components/shared/Animations';

export default function LoginPage() {
  const { t } = useTranslation();
  const { login, error, clearError } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(form);
    setLoading(false);
    if (res.success) navigate('/dashboard');
  };

  return (
    <div className="min-h-screen pt-20 pb-16 flex items-center relative overflow-hidden">
      <div className="absolute inset-0 gradient-premium opacity-50" />
      <FloatingOrb color="rgba(212,175,55,0.08)" size={300} top="20%" left="10%" />
      <FloatingOrb color="rgba(128,0,32,0.06)" size={250} bottom="20%" right="10%" delay={2} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md mx-auto px-4"
      >
        <div className="p-8 rounded-2xl border glass" style={{ borderColor: 'var(--border-color)' }}>
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-gold to-maroon flex items-center justify-center shadow-lg mb-4">
              <span className="text-white font-serif font-bold text-2xl">S</span>
            </div>
            <h1 className="font-serif text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('auth.login_title')}</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{t('auth.login_subtitle')}</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{t('auth.email_or_mobile')}</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" />
                <input
                  type="text"
                  value={form.identifier}
                  onChange={(e) => { setForm({ ...form, identifier: e.target.value }); clearError(); }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30 transition-all"
                  style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                  placeholder="email@example.com or 9876543210"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{t('auth.password')}</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30 transition-all"
                  style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                  required
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-xs text-gold hover:text-gold-light transition-colors">{t('auth.forgot_password')}</Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-maroon to-maroon-light text-white font-semibold text-sm shadow-lg hover:shadow-maroon/30 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50"
            >
              {loading ? '...' : t('auth.login_btn')}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
            {t('auth.no_account')}{' '}
            <Link to="/register" className="text-gold font-medium hover:text-gold-light transition-colors">{t('nav.register')}</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
