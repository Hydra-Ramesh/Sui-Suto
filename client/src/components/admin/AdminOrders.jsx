import { useState, useEffect } from 'react';
import { ShoppingBag, ChevronDown } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });
const STATUSES = ['consultation_booked','payment_pending','pickup_scheduled','stitching_in_progress','quality_check','delivery_dispatched','delivered'];
const statusColors = { consultation_booked:'bg-blue-500/10 text-blue-500', payment_pending:'bg-yellow-500/10 text-yellow-500', pickup_scheduled:'bg-orange-500/10 text-orange-500', stitching_in_progress:'bg-purple-500/10 text-purple-500', quality_check:'bg-indigo-500/10 text-indigo-500', delivery_dispatched:'bg-blue-600/10 text-blue-600', delivered:'bg-green-500/10 text-green-500' };

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const fetch = () => {
    const params = filter ? { status: filter } : {};
    api.get('/admin/orders', { params }).then(r => setOrders(r.data.orders || [])).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(fetch, [filter]);

  const updateStatus = async (id, status) => {
    setUpdating(id);
    await api.patch(`/admin/orders/${id}`, { status }).catch(() => {});
    fetch();
    setUpdating(null);
  };

  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3"><ShoppingBag size={22} className="text-gold" /><h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Order Management</h2></div>
        <select value={filter} onChange={e => setFilter(e.target.value)} className="px-3 py-1.5 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
          <option value="">All Statuses</option>
          {STATUSES.map(s => <option key={s} value={s}>{s.replace(/_/g,' ')}</option>)}
        </select>
      </div>
      {loading ? <div className="space-y-3">{[1,2,3].map(i=><div key={i} className="h-20 skeleton rounded-xl"/>)}</div> : orders.length === 0 ? (
        <p className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>No orders found</p>
      ) : (
        <div className="space-y-3">
          {orders.map(o => (
            <div key={o._id} className="p-4 rounded-xl border" style={{ borderColor: 'var(--border-color)' }}>
              <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                <div>
                  <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>#{o._id.slice(-6).toUpperCase()}</span>
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[o.status]||''}`}>{o.status?.replace(/_/g,' ')}</span>
                </div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{new Date(o.createdAt).toLocaleDateString()}</p>
              </div>
              <p className="text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
                {o.user?.name || 'User'} • {o.serviceType || 'N/A'} {o.totalAmount > 0 && `• ₹${o.totalAmount.toLocaleString()}`}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Change status:</span>
                {STATUSES.map(s => (
                  <button key={s} onClick={() => updateStatus(o._id, s)} disabled={o.status === s || updating === o._id}
                    className={`px-2 py-0.5 rounded-md text-[10px] border transition-all ${o.status === s ? 'opacity-50' : 'hover:bg-maroon/5'}`}
                    style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
                    {s.replace(/_/g,' ').slice(0,12)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
