import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FadeInWhenVisible, StaggerContainer, StaggerItem, Tilt3DCard } from '../components/shared/Animations';
import { Search, Filter, Heart, Eye, X, ChevronDown } from 'lucide-react';

const CATEGORIES = ['all', 'blouse', 'kurti', 'bridal', 'alteration', 'lehenga'];
const NECK_PATTERNS = ['Round', 'V-Neck', 'Boat Neck', 'Square', 'Sweetheart', 'Halter', 'Deep Back'];
const SLEEVE_TYPES = ['Sleeveless', 'Short', 'Three-Quarter', 'Full', 'Puff', 'Bell', 'Cap'];

const sampleDesigns = [
  { id: 1, title: 'Royal Maroon Bridal Blouse', category: 'bridal', price: { min: 5000, max: 12000 }, neck: 'Deep Back', sleeve: 'Full', trending: true, image: '/images/bridal-blouse.png' },
  { id: 2, title: 'Gold Embroidered Blouse', category: 'blouse', price: { min: 1500, max: 3000 }, neck: 'Round', sleeve: 'Short', trending: true, image: '/images/custom-blouse.png' },
  { id: 3, title: 'Silk Kurti - Indigo', category: 'kurti', price: { min: 1200, max: 2500 }, neck: 'V-Neck', sleeve: 'Three-Quarter', trending: false, image: '/images/designer-kurti.png' },
  { id: 4, title: 'Pastel Pink Party Blouse', category: 'blouse', price: { min: 800, max: 2000 }, neck: 'Boat Neck', sleeve: 'Puff', trending: false, image: '/images/custom-blouse.png' },
  { id: 5, title: 'Bridal Lehenga Blouse Set', category: 'bridal', price: { min: 8000, max: 25000 }, neck: 'Sweetheart', sleeve: 'Cap', trending: true, image: '/images/bridal-blouse.png' },
  { id: 6, title: 'Cotton Everyday Kurti', category: 'kurti', price: { min: 800, max: 1500 }, neck: 'Round', sleeve: 'Short', trending: false, image: '/images/designer-kurti.png' },
  { id: 7, title: 'Black Designer Blouse', category: 'blouse', price: { min: 1000, max: 2500 }, neck: 'Halter', sleeve: 'Sleeveless', trending: true, image: '/images/custom-blouse.png' },
  { id: 8, title: 'Festive Red Kurti', category: 'kurti', price: { min: 1500, max: 3500 }, neck: 'Square', sleeve: 'Bell', trending: false, image: '/images/designer-kurti.png' },
  { id: 9, title: 'Saree Blouse Alteration', category: 'alteration', price: { min: 200, max: 800 }, neck: 'Round', sleeve: 'Short', trending: false, image: '/images/custom-blouse.png' },
];

export default function GalleryPage() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [neckFilter, setNeckFilter] = useState('');
  const [sleeveFilter, setSleeveFilter] = useState('');
  const [favorites, setFavorites] = useState(new Set());
  const [preview, setPreview] = useState(null);

  const filtered = sampleDesigns.filter((d) => {
    if (activeCategory !== 'all' && d.category !== activeCategory) return false;
    if (search && !d.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (neckFilter && d.neck !== neckFilter) return false;
    if (sleeveFilter && d.sleeve !== sleeveFilter) return false;
    return true;
  });

  const toggleFav = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="sui-workspace-page min-h-screen pt-32 pb-16">
      <div className="sui-workspace-inner sui-gallery-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInWhenVisible>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">{t('gallery.collections', { defaultValue: 'Collections' })}</p>
            <h1 className="sui-workspace-title font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('nav.gallery')}
            </h1>
          </div>
        </FadeInWhenVisible>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" />
            <input
              type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder={t('common.search') + '...'}
              className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30 transition-all"
              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
            />
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all hover:bg-maroon/10"
            style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
            <Filter size={16} /> {t('common.filter')} <ChevronDown size={14} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 rounded-lg border p-4" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Neck pattern
              <select value={neckFilter} onChange={(e) => setNeckFilter(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
                <option value="">Any neck</option>
                {NECK_PATTERNS.map((neck) => <option key={neck} value={neck}>{neck}</option>)}
              </select>
            </label>
            <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Sleeve type
              <select value={sleeveFilter} onChange={(e) => setSleeveFilter(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
                <option value="">Any sleeve</option>
                {SLEEVE_TYPES.map((sleeve) => <option key={sleeve} value={sleeve}>{sleeve}</option>)}
              </select>
            </label>
          </div>
        )}

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat ? 'bg-gradient-to-r from-maroon to-maroon-light text-white shadow-lg' : 'border hover:bg-maroon/10'
              }`}
              style={activeCategory !== cat ? { borderColor: 'var(--border-color)', color: 'var(--text-secondary)' } : {}}>
              {cat === 'all' ? t('common.all') : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Design Grid */}
        <StaggerContainer className="sui-workspace-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {filtered.map((design) => (
            <StaggerItem key={design.id}>
              <Tilt3DCard intensity={6} className="h-full">
                <div className="sui-workspace-card group h-full rounded-2xl border overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-maroon/5"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                  {/* Image area */}
                  <div className="relative h-64 bg-gradient-to-br from-maroon/10 to-gold/10 overflow-hidden">
                    <img src={design.image} alt={design.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    {design.trending && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-gradient-to-r from-gold to-gold-light text-black text-[10px] font-bold rounded-full">
                        {t('gallery.trending', { defaultValue: 'Trending' })}
                      </span>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <button onClick={() => setPreview(design)}
                        className="p-2.5 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                        <Eye size={18} />
                      </button>
                      <button onClick={() => toggleFav(design.id)}
                        className="p-2.5 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                        <Heart size={18} className={favorites.has(design.id) ? 'fill-rose text-rose' : ''} />
                      </button>
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>{design.title}</h3>
                      <button onClick={() => toggleFav(design.id)}>
                        <Heart size={16} className={`transition-colors ${favorites.has(design.id) ? 'fill-rose text-rose' : 'text-gray-400'}`} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-maroon/10 text-maroon">{design.category}</span>
                      <span className="px-2 py-0.5 text-[10px] rounded-full" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>{design.neck}</span>
                      <span className="px-2 py-0.5 text-[10px] rounded-full" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>{design.sleeve}</span>
                    </div>
                    <p className="text-lg font-bold gradient-text-gold mt-3 font-serif">
                      ₹{design.price.min.toLocaleString()} - ₹{design.price.max.toLocaleString()}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg" style={{ color: 'var(--text-muted)' }}>No designs found. Try a different search or category.</p>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {preview && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setPreview(null)}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-md rounded-2xl p-6 border glass"
            style={{ borderColor: 'var(--border-color)' }} onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{preview.title}</h2>
              <button onClick={() => setPreview(null)}><X size={20} style={{ color: 'var(--text-muted)' }} /></button>
            </div>
            <div className="h-56 rounded-lg bg-gradient-to-br from-maroon/10 to-gold/10 overflow-hidden mb-4">
              <img src={preview.image} alt={preview.title} className="h-full w-full object-cover" />
            </div>
            <div className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <p><strong>Category:</strong> {preview.category}</p>
              <p><strong>Neck:</strong> {preview.neck}</p>
              <p><strong>Sleeve:</strong> {preview.sleeve}</p>
              <p className="text-xl font-bold gradient-text-gold font-serif">₹{preview.price.min.toLocaleString()} - ₹{preview.price.max.toLocaleString()}</p>
            </div>
            <Link to="/booking" className="mt-4 w-full inline-flex items-center justify-center py-3 rounded-xl bg-gradient-to-r from-maroon to-maroon-light text-white font-semibold text-sm hover:scale-[1.02] transition-all">
              Book Consultation
            </Link>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
