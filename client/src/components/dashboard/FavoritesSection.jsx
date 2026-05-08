import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
const api = axios.create({ baseURL: '/api', withCredentials: true });
export default function FavoritesSection() {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get('/favorites/my').then(r => setDesigns(r.data.designs||[])).catch(()=>{}).finally(()=>setLoading(false)); }, []);
  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor:'var(--bg-secondary)', borderColor:'var(--border-color)' }}>
      <div className="flex items-center gap-3 mb-6"><Heart size={22} className="text-gold"/><h2 className="font-serif text-xl font-bold" style={{ color:'var(--text-primary)' }}>Saved Designs</h2></div>
      {loading ? <div className="grid grid-cols-2 gap-3">{[1,2,3,4].map(i=><div key={i} className="h-40 skeleton rounded-xl"/>)}</div> : designs.length === 0 ? (
        <div className="text-center py-12"><Heart size={40} className="text-gold/30 mx-auto mb-3"/><p className="text-sm" style={{ color:'var(--text-muted)' }}>No saved designs yet.</p>
          <Link to="/gallery" className="inline-block mt-3 px-5 py-2 rounded-xl bg-gradient-to-r from-maroon to-maroon-light text-white text-sm font-semibold hover:scale-105 transition-all">Browse Gallery</Link></div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{designs.map(d => (
          <div key={d._id} className="rounded-xl border overflow-hidden group" style={{ borderColor:'var(--border-color)' }}>
            {d.images?.[0]?.url ? <img src={d.images[0].url} alt={d.title} className="w-full h-32 object-cover"/> : <div className="w-full h-32 bg-gradient-to-br from-maroon/20 to-gold/10 flex items-center justify-center"><Heart size={20} className="text-gold"/></div>}
            <div className="p-2"><p className="text-xs font-semibold truncate" style={{ color:'var(--text-primary)' }}>{d.title}</p><p className="text-[10px] capitalize" style={{ color:'var(--text-muted)' }}>{d.category}</p></div>
          </div>))}</div>
      )}
    </div>
  );
}
