import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Bell, Check, CheckCheck } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });

const typeIcons = {
  order_update: '📦', payment: '💳', consultation: '📅', reminder: '⏰', general: '📢',
};

export default function NotificationsSection() {
  const { t } = useTranslation();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = () => {
    api.get('/notifications/my').then((res) => {
      setNotifications(res.data.notifications || []);
      setUnreadCount(res.data.unreadCount || 0);
    }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchNotifications(); }, []);

  const markAllRead = async () => {
    await api.patch('/notifications/read-all');
    fetchNotifications();
  };

  const markRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    fetchNotifications();
  };

  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Bell size={22} className="text-gold" />
          <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('dashboard.notifications')}</h2>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-maroon text-white">{unreadCount}</span>
          )}
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead}
            className="flex items-center gap-1 text-xs text-gold hover:text-gold-light transition-colors">
            <CheckCheck size={14} /> Mark all read
          </button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-16 skeleton rounded-xl" />)}</div>
      ) : notifications.length === 0 ? (
        <div className="text-center py-12">
          <Bell size={40} className="text-gold/30 mx-auto mb-3" />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <div key={n._id}
              className={`p-3 rounded-xl border flex items-start gap-3 transition-all ${!n.isRead ? 'bg-gold/5' : ''}`}
              style={{ borderColor: 'var(--border-color)' }}>
              <span className="text-lg">{typeIcons[n.type] || '📢'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{n.title || n.type}</p>
                <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>{n.message}</p>
                <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>{new Date(n.createdAt).toLocaleString()}</p>
              </div>
              {!n.isRead && (
                <button onClick={() => markRead(n._id)} className="p-1 rounded-lg hover:bg-maroon/10 transition-all" title="Mark as read">
                  <Check size={14} className="text-gold" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
