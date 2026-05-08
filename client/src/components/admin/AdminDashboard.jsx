import { useState, useEffect } from 'react';
import { Users, ShoppingBag, CreditCard, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });

const StatCard = ({ icon: Icon, label, value, sub, color }) => (
  <div className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
    <div className="flex items-center justify-between mb-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}><Icon size={18} className="text-white" /></div>
      {sub && <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-green-500/10 text-green-500">{sub}</span>}
    </div>
    <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{value}</p>
    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
  </div>
);

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-24 skeleton rounded-2xl" />)}</div>;
  if (!data) return <p className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>Failed to load dashboard data.</p>;

  const { stats, charts } = data;
  const statusColors = { consultation_booked: '#3b82f6', payment_pending: '#eab308', pickup_scheduled: '#f97316', stitching_in_progress: '#a855f7', quality_check: '#6366f1', delivery_dispatched: '#2563eb', delivered: '#22c55e' };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Users" value={stats.totalUsers} sub={`+${stats.newUsersThisMonth} this month`} color="bg-blue-500" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={stats.totalOrders} sub={`+${stats.ordersThisMonth} this month`} color="bg-purple-500" />
        <StatCard icon={CreditCard} label="Total Revenue" value={`₹${(stats.totalRevenue || 0).toLocaleString()}`} sub={`₹${(stats.revenueThisMonth || 0).toLocaleString()} this month`} color="bg-gradient-to-br from-maroon to-gold" />
        <StatCard icon={Calendar} label="Upcoming Consultations" value={stats.upcomingConsultations} color="bg-green-500" />
      </div>

      {/* Alert Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border flex items-center gap-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center"><AlertTriangle size={16} className="text-yellow-500" /></div>
          <div><p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{stats.pendingOrders}</p><p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Pending Orders</p></div>
        </div>
        <div className="p-4 rounded-xl border flex items-center gap-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center"><TrendingUp size={16} className="text-purple-500" /></div>
          <div><p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{stats.inProgressOrders}</p><p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>In Progress</p></div>
        </div>
        <div className="p-4 rounded-xl border flex items-center gap-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center"><AlertTriangle size={16} className="text-red-500" /></div>
          <div><p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{stats.lowStockCount}</p><p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Low Stock Items</p></div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders by Status */}
        <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
          <h3 className="font-serif text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Orders by Status</h3>
          <div className="space-y-2">
            {(charts.ordersByStatus || []).map(s => {
              const total = charts.ordersByStatus.reduce((a, b) => a + b.count, 0) || 1;
              const pct = Math.round((s.count / total) * 100);
              return (
                <div key={s._id} className="flex items-center gap-3">
                  <span className="text-xs w-28 truncate capitalize" style={{ color: 'var(--text-secondary)' }}>{(s._id || '').replace(/_/g, ' ')}</span>
                  <div className="flex-1 h-5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: statusColors[s._id] || '#888' }} />
                  </div>
                  <span className="text-xs font-semibold w-8 text-right" style={{ color: 'var(--text-primary)' }}>{s.count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue Last 7 Days */}
        <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
          <h3 className="font-serif text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Revenue (Last 7 Days)</h3>
          {(charts.revenueByDay || []).length === 0 ? (
            <p className="text-xs text-center py-8" style={{ color: 'var(--text-muted)' }}>No revenue data yet</p>
          ) : (
            <div className="flex items-end gap-2 h-32">
              {charts.revenueByDay.map(d => {
                const maxR = Math.max(...charts.revenueByDay.map(x => x.total)) || 1;
                const h = Math.max((d.total / maxR) * 100, 4);
                return (
                  <div key={d._id} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[9px] font-medium" style={{ color: 'var(--text-muted)' }}>₹{(d.total / 1000).toFixed(1)}k</span>
                    <div className="w-full rounded-t-lg bg-gradient-to-t from-maroon to-gold transition-all" style={{ height: `${h}%` }} />
                    <span className="text-[9px]" style={{ color: 'var(--text-muted)' }}>{d._id.slice(-5)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Top Services */}
      <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <h3 className="font-serif text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Top Services</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(charts.topServices || []).map((s, i) => (
            <div key={s._id} className="p-3 rounded-xl border flex items-center gap-3" style={{ borderColor: 'var(--border-color)' }}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center text-gold font-bold text-sm">#{i + 1}</div>
              <div>
                <p className="text-sm font-semibold capitalize" style={{ color: 'var(--text-primary)' }}>{s._id}</p>
                <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{s.count} orders • ₹{(s.revenue || 0).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
