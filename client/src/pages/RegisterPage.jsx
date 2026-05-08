import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { Eye, EyeOff, Mail, Phone, Lock, User } from 'lucide-react';
import { FloatingOrb } from '../components/shared/Animations';

export default function RegisterPage() {
  const { t } = useTranslation();
  const { register, error, clearError } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirmPassword: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (form.password !== form.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    const res = await register({ name: form.name, email: form.email, mobile: form.mobile, password: form.password });
    setLoading(false);
    if (res.success) navigate('/dashboard');
  };

  const fields = [
    { key: 'name', label: t('auth.name'), type: 'text', icon: User, placeholder: 'Full Name' },
    { key: 'email', label: t('auth.email'), type: 'email', icon: Mail, placeholder: 'email@example.com' },
    { key: 'mobile', label: t('auth.mobile'), type: 'tel', icon: Phone, placeholder: '9876543210' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 flex items-center relative overflow-hidden">
      <div className="absolute inset-0 gradient-premium opacity-50" />
      <FloatingOrb color="rgba(212,175,55,0.08)" size={300} top="20%" right="10%" />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative w-full max-w-md mx-auto px-4">
        <div className="p-8 rounded-2xl border glass" style={{ borderColor: 'var(--border-color)' }}>
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-gold to-maroon flex items-center justify-center shadow-lg mb-4">
              <span className="text-white font-serif font-bold text-2xl">S</span>
            </div>
            <h1 className="font-serif text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('auth.register_title')}</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{t('auth.register_subtitle')}</p>
          </div>

          {(error || localError) && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">{localError || error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ key, label, type, icon: Icon, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{label}</label>
                <div className="relative">
                  <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" />
                  <input type={type} value={form[key]} onChange={(e) => { setForm({ ...form, [key]: e.target.value }); clearError(); setLocalError(''); }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30 transition-all"
                    style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    placeholder={placeholder} required />
                </div>
              </div>
            ))}

            {['password', 'confirmPassword'].map((key) => (
              <div key={key}>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  {key === 'password' ? t('auth.password') : t('auth.confirm_password')}
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" />
                  <input type={showPw ? 'text' : 'password'} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30 transition-all"
                    style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} required />
                  {key === 'password' && (
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-maroon to-maroon-light text-white font-semibold text-sm shadow-lg hover:shadow-maroon/30 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50">
              {loading ? '...' : t('auth.register_btn')}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
            {t('auth.have_account')}{' '}
            <Link to="/login" className="text-gold font-medium hover:text-gold-light transition-colors">{t('nav.login')}</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
