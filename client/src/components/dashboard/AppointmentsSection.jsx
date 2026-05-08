import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Video, ExternalLink } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });

const statusColors = {
  pending: 'bg-yellow-500/10 text-yellow-500',
  confirmed: 'bg-green-500/10 text-green-500',
  completed: 'bg-blue-500/10 text-blue-500',
  cancelled: 'bg-red-500/10 text-red-500',
  rescheduled: 'bg-orange-500/10 text-orange-500',
};

export default function AppointmentsSection() {
  const { t } = useTranslation();
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/consultations/my').then((res) => {
      setConsultations(res.data.consultations || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center gap-3 mb-6">
        <Calendar size={22} className="text-gold" />
        <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('dashboard.appointments')}</h2>
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2].map((i) => <div key={i} className="h-20 skeleton rounded-xl" />)}</div>
      ) : consultations.length === 0 ? (
        <div className="text-center py-12">
          <Calendar size={40} className="text-gold/30 mx-auto mb-3" />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No appointments yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {consultations.map((c) => (
            <div key={c._id} className="p-4 rounded-xl border" style={{ borderColor: 'var(--border-color)' }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold capitalize" style={{ color: 'var(--text-primary)' }}>{c.serviceType}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[c.status] || ''}`}>{c.status}</span>
                </div>
                {c.isVideoConsultation && <Video size={16} className="text-gold" />}
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                📅 {new Date(c.date).toLocaleDateString()} • ⏰ {c.timeSlot}
              </p>
              {c.meetLink && (
                <a href={c.meetLink} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-xs text-gold hover:text-gold-light transition-colors">
                  <Video size={12} /> Join Video Call <ExternalLink size={10} />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
