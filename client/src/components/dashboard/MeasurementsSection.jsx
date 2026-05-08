import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Ruler, Save } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });

const FIELDS = [
  { key: 'bust', label: 'Bust (inches)', type: 'number' },
  { key: 'waist', label: 'Waist (inches)', type: 'number' },
  { key: 'shoulder', label: 'Shoulder (inches)', type: 'number' },
  { key: 'blouseLength', label: 'Blouse Length (inches)', type: 'number' },
  { key: 'sleeveLength', label: 'Sleeve Length (inches)', type: 'number' },
  { key: 'neckDepthFront', label: 'Neck Depth Front (inches)', type: 'number' },
  { key: 'neckDepthBack', label: 'Neck Depth Back (inches)', type: 'number' },
];

const SLEEVE_TYPES = ['short', 'three-quarter', 'full', 'sleeveless', 'puff', 'bell'];
const FITTING_PREFS = ['tight', 'regular', 'loose'];

export default function MeasurementsSection() {
  const { t } = useTranslation();
  const [data, setData] = useState({
    bust: '', waist: '', shoulder: '', blouseLength: '', sleeveLength: '',
    neckDepthFront: '', neckDepthBack: '', sleeveType: 'short', fittingPreference: 'regular', notes: '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/measurements/my').then((res) => {
      if (res.data.measurement) {
        const m = res.data.measurement;
        setData({
          bust: m.bust || '', waist: m.waist || '', shoulder: m.shoulder || '',
          blouseLength: m.blouseLength || '', sleeveLength: m.sleeveLength || '',
          neckDepthFront: m.neckDepthFront || '', neckDepthBack: m.neckDepthBack || '',
          sleeveType: m.sleeveType || 'short', fittingPreference: m.fittingPreference || 'regular',
          notes: m.notes || '',
        });
      }
    }).catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.post('/measurements', data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      alert('Failed to save');
    }
    setSaving(false);
  };

  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center gap-3 mb-6">
        <Ruler size={22} className="text-gold" />
        <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('dashboard.measurements')}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {FIELDS.map(({ key, label, type }) => (
          <div key={key}>
            <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>{label}</label>
            <input type={type} value={data[key]} onChange={(e) => setData({ ...data, [key]: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              step="0.5" min="0" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Sleeve Type</label>
          <select value={data.sleeveType} onChange={(e) => setData({ ...data, sleeveType: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30"
            style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
            {SLEEVE_TYPES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ')}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Fitting Preference</label>
          <div className="flex gap-2">
            {FITTING_PREFS.map((p) => (
              <button key={p} onClick={() => setData({ ...data, fittingPreference: p })}
                className={`flex-1 py-2 rounded-xl border text-sm font-medium transition-all ${
                  data.fittingPreference === p ? 'border-gold bg-gold/10 text-gold' : 'hover:bg-maroon/5'
                }`}
                style={{ borderColor: data.fittingPreference === p ? '#D4AF37' : 'var(--border-color)', color: data.fittingPreference !== p ? 'var(--text-secondary)' : undefined }}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Additional Notes</label>
        <textarea value={data.notes} onChange={(e) => setData({ ...data, notes: e.target.value })} rows={2}
          className="w-full px-3 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30 resize-none"
          style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
          placeholder="Any specific fitting notes or preferences..." />
      </div>

      <button onClick={handleSave} disabled={saving}
        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-maroon to-maroon-light text-white text-sm font-semibold hover:scale-[1.02] transition-all disabled:opacity-50">
        <Save size={16} />
        {saved ? '✓ Saved!' : saving ? 'Saving...' : t('dashboard.save')}
      </button>
    </div>
  );
}
