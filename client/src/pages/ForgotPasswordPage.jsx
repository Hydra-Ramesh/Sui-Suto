import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FloatingOrb } from '../components/shared/Animations';
import { Mail, Phone, ArrowLeft, Send } from 'lucide-react';

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [method, setMethod] = useState(null); // 'email' or 'sms'
  const [identifier, setIdentifier] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: API call
    setSent(true);
  };

  return (
    <div className="min-h-screen pt-20 pb-16 flex items-center relative overflow-hidden">
      <div className="absolute inset-0 gradient-premium opacity-50" />
      <FloatingOrb color="rgba(212,175,55,0.08)" size={300} top="20%" left="10%" />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md mx-auto px-4">
        <div className="p-8 rounded-2xl border glass" style={{ borderColor: 'var(--border-color)' }}>
          <div className="text-center mb-8">
            <h1 className="font-serif text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('auth.reset_title')}</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{t('auth.reset_subtitle')}</p>
          </div>

          {sent ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                <Send size={28} className="text-green-500" />
              </div>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                {method === 'email' ? t('auth.reset_link_sent') : t('auth.otp_sent')}
              </p>
              <Link to="/login" className="inline-block mt-4 text-sm text-gold hover:text-gold-light transition-colors">
                <ArrowLeft size={14} className="inline mr-1" /> Back to Login
              </Link>
            </div>
          ) : !method ? (
            <div className="space-y-3">
              <button onClick={() => setMethod('email')}
                className="w-full flex items-center gap-4 p-4 rounded-xl border hover:bg-maroon/5 transition-all"
                style={{ borderColor: 'var(--border-color)' }}>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center">
                  <Mail size={20} className="text-gold" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{t('auth.reset_via_email')}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>We'll send a reset link to your email</p>
                </div>
              </button>
              <button onClick={() => setMethod('sms')}
                className="w-full flex items-center gap-4 p-4 rounded-xl border hover:bg-maroon/5 transition-all"
                style={{ borderColor: 'var(--border-color)' }}>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center">
                  <Phone size={20} className="text-gold" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{t('auth.reset_via_sms')}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>We'll send an OTP to your mobile</p>
                </div>
              </button>
              <Link to="/login" className="block text-center text-sm text-gold hover:text-gold-light mt-4 transition-colors">
                <ArrowLeft size={14} className="inline mr-1" /> Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  {method === 'email' ? t('auth.email') : t('auth.mobile')}
                </label>
                <div className="relative">
                  {method === 'email' ? <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" /> : <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" />}
                  <input type={method === 'email' ? 'email' : 'tel'} value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30"
                    style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    placeholder={method === 'email' ? 'email@example.com' : '9876543210'} required />
                </div>
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-maroon to-maroon-light text-white font-semibold text-sm shadow-lg hover:scale-[1.02] transition-all">
                {method === 'email' ? 'Send Reset Link' : 'Send OTP'}
              </button>
              <button type="button" onClick={() => setMethod(null)} className="w-full text-center text-sm text-gold hover:text-gold-light transition-colors">
                Choose different method
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
