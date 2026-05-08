import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CreditCard } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });

export default function PaymentsSection() {
  const { t } = useTranslation();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/payments/my').then((res) => {
      setPayments(res.data.payments || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center gap-3 mb-6">
        <CreditCard size={22} className="text-gold" />
        <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('dashboard.payments')}</h2>
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2].map((i) => <div key={i} className="h-16 skeleton rounded-xl" />)}</div>
      ) : payments.length === 0 ? (
        <div className="text-center py-12">
          <CreditCard size={40} className="text-gold/30 mx-auto mb-3" />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No payments yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-color)' }}>
                <th className="text-left py-2 px-3 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Date</th>
                <th className="text-left py-2 px-3 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Amount</th>
                <th className="text-left py-2 px-3 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Type</th>
                <th className="text-left py-2 px-3 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="border-b last:border-0" style={{ borderColor: 'var(--border-color)' }}>
                  <td className="py-3 px-3" style={{ color: 'var(--text-secondary)' }}>{new Date(p.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 px-3 font-semibold text-gold">₹{p.amount.toLocaleString()}</td>
                  <td className="py-3 px-3 capitalize" style={{ color: 'var(--text-secondary)' }}>{p.type}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      p.status === 'paid' ? 'bg-green-500/10 text-green-500' :
                      p.status === 'failed' ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
