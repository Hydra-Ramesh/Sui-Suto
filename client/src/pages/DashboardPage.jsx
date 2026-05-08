import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { FadeInWhenVisible } from '../components/shared/Animations';
import MeasurementsSection from '../components/dashboard/MeasurementsSection';
import OrdersSection from '../components/dashboard/OrdersSection';
import AppointmentsSection from '../components/dashboard/AppointmentsSection';
import PaymentsSection from '../components/dashboard/PaymentsSection';
import NotificationsSection from '../components/dashboard/NotificationsSection';
import FavoritesSection from '../components/dashboard/FavoritesSection';
import {
  User, Ruler, ShoppingBag, Calendar, CreditCard, Heart,
  MapPin, Bell, Camera, LogOut, Plus, Trash2, Edit2
} from 'lucide-react';

function Sidebar() {
  const { t } = useTranslation();
  const location = useLocation();
  const { logout } = useAuthStore();
  const links = [
    { to: '/dashboard', label: t('dashboard.profile'), icon: User, exact: true },
    { to: '/dashboard/measurements', label: t('dashboard.measurements'), icon: Ruler },
    { to: '/dashboard/orders', label: t('dashboard.orders'), icon: ShoppingBag },
    { to: '/dashboard/appointments', label: t('dashboard.appointments'), icon: Calendar },
    { to: '/dashboard/payments', label: t('dashboard.payments'), icon: CreditCard },
    { to: '/dashboard/favorites', label: t('dashboard.favorites'), icon: Heart },
    { to: '/dashboard/addresses', label: t('dashboard.addresses'), icon: MapPin },
    { to: '/dashboard/notifications', label: t('dashboard.notifications'), icon: Bell },
  ];
  const isActive = (to, exact) => exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="w-full lg:w-64 flex-shrink-0">
      <nav className="p-4 rounded-2xl border flex gap-2 overflow-x-auto lg:block lg:space-y-1" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        {links.map(({ to, label, icon: Icon, exact }) => (
          <Link key={to} to={to}
            className={`flex min-w-max items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isActive(to, exact) ? 'bg-gradient-to-r from-maroon/10 to-gold/5 text-gold' : 'hover:bg-maroon/5'
            }`}
            style={!isActive(to, exact) ? { color: 'var(--text-secondary)' } : {}}>
            <Icon size={16} />
            {label}
          </Link>
        ))}
        <button onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors">
          <LogOut size={16} /> {t('nav.logout')}
        </button>
      </nav>
    </div>
  );
}

function ProfileSection() {
  const { t } = useTranslation();
  const { user, updateProfile } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', dob: user?.dob?.slice(0, 10) || '', photo: user?.photo || '' });

  const handleSave = async () => {
    await updateProfile(form);
    setEditing(false);
  };

  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('dashboard.profile')}</h2>
        <button onClick={() => setEditing(!editing)} className="px-4 py-1.5 rounded-lg text-xs font-medium border hover:bg-maroon/10 transition-all"
          style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
          <Edit2 size={12} className="inline mr-1" />{editing ? 'Cancel' : t('dashboard.edit_profile')}
        </button>
      </div>

      <div className="flex flex-col items-center mb-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-maroon to-gold flex items-center justify-center text-white font-serif text-2xl font-bold shadow-lg">
          {user?.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        {editing && <button className="mt-2 text-xs text-gold"><Camera size={12} className="inline mr-1" />{t('dashboard.update_photo')}</button>}
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>{t('auth.name')}</label>
          {editing ? (
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
          ) : (
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>{t('auth.email')}</label>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user?.email} <span className="text-[10px] text-gold">(cannot change)</span></p>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>{t('auth.mobile')}</label>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user?.mobile} <span className="text-[10px] text-gold">(cannot change)</span></p>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>{t('dashboard.dob')}</label>
          {editing ? (
            <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
          ) : (
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user?.dob ? new Date(user.dob).toLocaleDateString() : 'Not set'}</p>
          )}
        </div>
        {editing && (
          <button onClick={handleSave}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-maroon to-maroon-light text-white text-sm font-semibold hover:scale-[1.02] transition-all">
            {t('dashboard.save')}
          </button>
        )}
      </div>
    </div>
  );
}

function AddressesSection() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const addresses = user?.addresses || [];

  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('dashboard.addresses')}</h2>
        <button className="flex items-center gap-1 px-4 py-1.5 rounded-lg text-xs font-medium bg-gradient-to-r from-maroon to-maroon-light text-white hover:scale-105 transition-all">
          <Plus size={12} /> {t('dashboard.add_address')}
        </button>
      </div>
      {addresses.length === 0 ? (
        <p className="text-center py-8 text-sm" style={{ color: 'var(--text-muted)' }}>No saved addresses. Add one to speed up your orders!</p>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr, i) => (
            <div key={i} className="p-4 rounded-xl border flex justify-between items-start"
              style={{ borderColor: 'var(--border-color)' }}>
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{addr.label} {addr.isDefault && <span className="text-[10px] text-gold ml-1">Default</span>}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{addr.addressLine1}, {addr.city}, {addr.state} - {addr.pincode}</p>
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 rounded-lg hover:bg-maroon/10 transition-all"><Edit2 size={14} style={{ color: 'var(--text-muted)' }} /></button>
                <button className="p-1.5 rounded-lg hover:bg-red-500/10 transition-all"><Trash2 size={14} className="text-red-400" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PlaceholderSection({ title, icon: Icon }) {
  return (
    <div className="p-6 rounded-2xl border text-center py-16" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <Icon size={40} className="text-gold mx-auto mb-3" />
      <h2 className="font-serif text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{title}</h2>
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Coming soon</p>
    </div>
  );
}

export default function DashboardPage() {
  const { t } = useTranslation();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <h1 className="font-serif text-3xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>{t('dashboard.title')}</h1>
        </FadeInWhenVisible>
        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar />
          <div className="flex-1">
            <Routes>
              <Route index element={<ProfileSection />} />
              <Route path="profile" element={<ProfileSection />} />
              <Route path="addresses" element={<AddressesSection />} />
              <Route path="measurements" element={<MeasurementsSection />} />
              <Route path="orders" element={<OrdersSection />} />
              <Route path="appointments" element={<AppointmentsSection />} />
              <Route path="payments" element={<PaymentsSection />} />
              <Route path="favorites" element={<FavoritesSection />} />
              <Route path="notifications" element={<NotificationsSection />} />
            </Routes>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
