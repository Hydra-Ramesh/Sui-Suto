import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingBag, Eye } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });

const statusColors = {
  consultation_booked: 'bg-blue-500/10 text-blue-500',
  payment_pending: 'bg-yellow-500/10 text-yellow-500',
  pickup_scheduled: 'bg-orange-500/10 text-orange-500',
  stitching_in_progress: 'bg-purple-500/10 text-purple-500',
  quality_check: 'bg-indigo-500/10 text-indigo-500',
  delivery_dispatched: 'bg-blue-600/10 text-blue-600',
  delivered: 'bg-green-500/10 text-green-500',
};

export default function OrdersSection() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my').then((res) => {
      setOrders(res.data.orders || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center gap-3 mb-6">
        <ShoppingBag size={22} className="text-gold" />
        <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('dashboard.orders')}</h2>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 skeleton rounded-xl" />)}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingBag size={40} className="text-gold/30 mx-auto mb-3" />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No orders yet. Book a consultation to get started!</p>
          <Link to="/booking" className="inline-block mt-3 px-5 py-2 rounded-xl bg-gradient-to-r from-maroon to-maroon-light text-white text-sm font-semibold hover:scale-105 transition-all">
            Book Now
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order._id} className="p-4 rounded-xl border flex items-center justify-between gap-4 hover:shadow-md transition-shadow"
              style={{ borderColor: 'var(--border-color)' }}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                    #{order._id.slice(-6).toUpperCase()}
                  </p>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[order.status] || ''}`}>
                    {t(`order.${order.status}`)}
                  </span>
                </div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {order.serviceType} • {new Date(order.createdAt).toLocaleDateString()}
                  {order.totalAmount > 0 && ` • ₹${order.totalAmount.toLocaleString()}`}
                </p>
              </div>
              <Link to={`/orders/${order._id}`} className="p-2 rounded-lg hover:bg-maroon/10 transition-all" title="Track Order">
                <Eye size={16} className="text-gold" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
