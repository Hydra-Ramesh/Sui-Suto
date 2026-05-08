import { useState, useEffect } from 'react';
import { Calendar, Video, ExternalLink } from 'lucide-react';
import axios from 'axios';
const api = axios.create({ baseURL: '/api', withCredentials: true });
const ST = ['pending','confirmed','completed','cancelled','rescheduled'];
const SC = { pending:'bg-yellow-500/10 text-yellow-500', confirmed:'bg-green-500/10 text-green-500', completed:'bg-blue-500/10 text-blue-500', cancelled:'bg-red-500/10 text-red-500', rescheduled:'bg-orange-500/10 text-orange-500' };
export default function AdminConsultations() {
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const load = () => { api.get('/admin/consultations', { params: filter ? { status: filter } : {} }).then(r => setList(r.data.consultations || [])).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, [filter]);
  const update = async (id, s) => { await api.patch(`/admin/consultations/${id}`, { status: s }).catch(() => {}); load(); };
  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3"><Calendar size={22} className="text-gold" /><h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Consultations</h2></div>
        <select value={filter} onChange={e => setFilter(e.target.value)} className="px-3 py-1.5 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
          <option value="">All</option>{ST.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {loading ? <div className="space-y-3">{[1,2].map(i=><div key={i} className="h-20 skeleton rounded-xl"/>)}</div> : list.length === 0 ? (
        <p className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>No consultations</p>
      ) : (<div className="space-y-3">{list.map(c => (
        <div key={c._id} className="p-4 rounded-xl border" style={{ borderColor: 'var(--border-color)' }}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold capitalize" style={{ color: 'var(--text-primary)' }}>{c.serviceType}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${SC[c.status]||''}`}>{c.status}</span>
            {c.isVideoConsultation && <Video size={14} className="text-gold" />}
          </div>
          <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>{c.user?.name} • {new Date(c.date).toLocaleDateString()} • {c.timeSlot}</p>
          {c.meetLink && <a href={c.meetLink} target="_blank" rel="noopener noreferrer" className="text-[10px] text-gold inline-flex items-center gap-1"><Video size={10}/> Join <ExternalLink size={8}/></a>}
          <div className="flex gap-1 mt-2">{ST.map(s => (
            <button key={s} onClick={() => update(c._id, s)} disabled={c.status === s} className={`px-2 py-0.5 rounded text-[10px] border capitalize ${c.status === s ? 'opacity-40' : 'hover:bg-maroon/5'}`} style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>{s}</button>
          ))}</div>
        </div>))}</div>)}
    </div>
  );
}
