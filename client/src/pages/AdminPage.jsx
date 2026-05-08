import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { FadeInWhenVisible } from '../components/shared/Animations';
import { BarChart3, ShoppingBag, Calendar, Package, Users, Sparkles } from 'lucide-react';
import AdminDashboard from '../components/admin/AdminDashboard';
import AdminOrders from '../components/admin/AdminOrders';
import AdminConsultations from '../components/admin/AdminConsultations';
import AdminInventory from '../components/admin/AdminInventory';
import AdminContentGen from '../components/admin/AdminContentGen';

function AdminSidebar() {
  const location = useLocation();
  const links = [
    { to: '/admin', label: 'Dashboard', icon: BarChart3, exact: true },
    { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
    { to: '/admin/consultations', label: 'Consultations', icon: Calendar },
    { to: '/admin/inventory', label: 'Inventory', icon: Package },
    { to: '/admin/content', label: 'AI Content', icon: Sparkles },
  ];
  const isActive = (to, exact) => exact ? location.pathname === to : location.pathname.startsWith(to);
  return (
    <div className="w-full lg:w-56 flex-shrink-0">
      <nav className="p-3 rounded-2xl border flex gap-2 overflow-x-auto lg:block lg:space-y-1" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        {links.map(({ to, label, icon: Icon, exact }) => (
          <Link key={to} to={to}
            className={`flex min-w-max items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive(to, exact) ? 'bg-gradient-to-r from-maroon/10 to-gold/5 text-gold' : 'hover:bg-maroon/5'}`}
            style={!isActive(to, exact) ? { color: 'var(--text-secondary)' } : {}}>
            <Icon size={16} />{label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default function AdminPage() {
  const { t } = useTranslation();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <h1 className="font-serif text-3xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>Admin Panel</h1>
        </FadeInWhenVisible>
        <div className="flex flex-col lg:flex-row gap-6">
          <AdminSidebar />
          <div className="flex-1 min-w-0">
            <Routes>
              <Route index element={<AdminDashboard />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="consultations" element={<AdminConsultations />} />
              <Route path="inventory" element={<AdminInventory />} />
              <Route path="content" element={<AdminContentGen />} />
            </Routes>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
