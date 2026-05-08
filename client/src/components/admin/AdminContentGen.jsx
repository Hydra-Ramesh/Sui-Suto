import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import axios from 'axios';
const api = axios.create({ baseURL: '/api', withCredentials: true });
export default function AdminContentGen() {
  const [keywords, setKeywords] = useState('');
  const [category, setCategory] = useState('blouse');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const generate = async () => {
    if (!keywords.trim()) return;
    setLoading(true); setResult('');
    try {
      const r = await api.post('/api/ai/generate-content', { keywords, category, language: 'en' });
      setResult(typeof r.data.content === 'string' ? r.data.content : JSON.stringify(r.data.content, null, 2));
    } catch { setResult('Generation failed. Please try again.'); }
    setLoading(false);
  };
  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center gap-3 mb-6"><Sparkles size={22} className="text-gold"/><h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>AI Content Generator</h2></div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <input placeholder="Keywords (e.g. red silk bridal)" value={keywords} onChange={e=>setKeywords(e.target.value)} className="sm:col-span-2 px-3 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30" style={{ backgroundColor:'var(--bg-tertiary)', borderColor:'var(--border-color)', color:'var(--text-primary)' }}/>
        <select value={category} onChange={e=>setCategory(e.target.value)} className="px-3 py-2.5 rounded-xl border text-sm" style={{ backgroundColor:'var(--bg-tertiary)', borderColor:'var(--border-color)', color:'var(--text-primary)' }}>
          {['blouse','kurti','bridal','lehenga','alteration'].map(c=><option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <button onClick={generate} disabled={loading||!keywords.trim()} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-maroon to-gold text-white text-sm font-semibold hover:scale-[1.02] transition-all disabled:opacity-50 flex items-center gap-2">
        {loading ? <><Loader2 size={14} className="animate-spin"/>Generating...</> : <><Sparkles size={14}/>Generate Content</>}
      </button>
      {result && (
        <div className="mt-4 p-4 rounded-xl border overflow-auto max-h-[400px]" style={{ borderColor:'var(--border-color)', backgroundColor:'var(--bg-tertiary)' }}>
          <pre className="text-xs whitespace-pre-wrap leading-relaxed" style={{ color:'var(--text-primary)' }}>{result}</pre>
        </div>
      )}
    </div>
  );
}
