import { useState, useEffect } from 'react';
import { Package, Plus, Trash2, Save, AlertTriangle } from 'lucide-react';
import axios from 'axios';
const api = axios.create({ baseURL: '/api', withCredentials: true });
const CATS = ['fabric','thread','button','zipper','lining','embellishment','other'];
export default function AdminInventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name:'', category:'fabric', quantity:0, unit:'meters', costPerUnit:0, supplier:'', reorderLevel:5 });
  const load = () => { api.get('/admin/inventory').then(r => setItems(r.data.items||[])).catch(()=>{}).finally(()=>setLoading(false)); };
  useEffect(load, []);
  const addItem = async () => { await api.post('/admin/inventory', form).catch(()=>{}); setShowAdd(false); setForm({ name:'', category:'fabric', quantity:0, unit:'meters', costPerUnit:0, supplier:'', reorderLevel:5 }); load(); };
  const delItem = async (id) => { await api.delete(`/admin/inventory/${id}`).catch(()=>{}); load(); };
  const inp = (k,v) => setForm({...form,[k]:v});
  return (
    <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3"><Package size={22} className="text-gold"/><h2 className="font-serif text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Inventory</h2></div>
        <button onClick={()=>setShowAdd(!showAdd)} className="flex items-center gap-1 px-4 py-1.5 rounded-lg text-xs font-medium bg-gradient-to-r from-maroon to-maroon-light text-white hover:scale-105 transition-all"><Plus size={12}/> Add Item</button>
      </div>
      {showAdd && (
        <div className="p-4 rounded-xl border mb-4 grid grid-cols-2 sm:grid-cols-4 gap-3" style={{ borderColor: 'var(--border-color)' }}>
          <input placeholder="Name" value={form.name} onChange={e=>inp('name',e.target.value)} className="px-3 py-2 rounded-lg border text-xs col-span-2" style={{ backgroundColor:'var(--bg-tertiary)', borderColor:'var(--border-color)', color:'var(--text-primary)' }}/>
          <select value={form.category} onChange={e=>inp('category',e.target.value)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor:'var(--bg-tertiary)', borderColor:'var(--border-color)', color:'var(--text-primary)' }}>{CATS.map(c=><option key={c} value={c}>{c}</option>)}</select>
          <input type="number" placeholder="Qty" value={form.quantity} onChange={e=>inp('quantity',+e.target.value)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor:'var(--bg-tertiary)', borderColor:'var(--border-color)', color:'var(--text-primary)' }}/>
          <input placeholder="Unit" value={form.unit} onChange={e=>inp('unit',e.target.value)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor:'var(--bg-tertiary)', borderColor:'var(--border-color)', color:'var(--text-primary)' }}/>
          <input type="number" placeholder="Cost/unit" value={form.costPerUnit} onChange={e=>inp('costPerUnit',+e.target.value)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor:'var(--bg-tertiary)', borderColor:'var(--border-color)', color:'var(--text-primary)' }}/>
          <input placeholder="Supplier" value={form.supplier} onChange={e=>inp('supplier',e.target.value)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor:'var(--bg-tertiary)', borderColor:'var(--border-color)', color:'var(--text-primary)' }}/>
          <button onClick={addItem} className="px-4 py-2 rounded-lg bg-gradient-to-r from-maroon to-gold text-white text-xs font-semibold hover:scale-105 transition-all flex items-center gap-1 justify-center"><Save size={12}/>Save</button>
        </div>
      )}
      {loading ? <div className="space-y-2">{[1,2,3].map(i=><div key={i} className="h-14 skeleton rounded-xl"/>)}</div> : items.length === 0 ? (
        <p className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>No inventory items</p>
      ) : (
        <div className="overflow-x-auto"><table className="w-full text-xs">
          <thead><tr className="border-b" style={{ borderColor:'var(--border-color)' }}>
            {['Name','Category','Qty','Unit','Cost','Supplier',''].map(h=><th key={h} className="text-left py-2 px-2 font-medium" style={{ color:'var(--text-muted)' }}>{h}</th>)}
          </tr></thead>
          <tbody>{items.map(it=>(
            <tr key={it._id} className="border-b last:border-0" style={{ borderColor:'var(--border-color)' }}>
              <td className="py-2 px-2 font-semibold" style={{ color:'var(--text-primary)' }}>{it.name}</td>
              <td className="py-2 px-2 capitalize" style={{ color:'var(--text-secondary)' }}>{it.category}</td>
              <td className="py-2 px-2" style={{ color: it.quantity <= (it.reorderLevel||5) ? '#ef4444' : 'var(--text-secondary)' }}>
                <span className="inline-flex items-center gap-1">
                  {it.quantity}
                  {it.quantity <= (it.reorderLevel||5) && <AlertTriangle size={12} />}
                </span>
              </td>
              <td className="py-2 px-2" style={{ color:'var(--text-secondary)' }}>{it.unit}</td>
              <td className="py-2 px-2 text-gold">₹{it.costPerUnit}</td>
              <td className="py-2 px-2" style={{ color:'var(--text-secondary)' }}>{it.supplier||'-'}</td>
              <td className="py-2 px-2"><button onClick={()=>delItem(it._id)} className="p-1 rounded hover:bg-red-500/10"><Trash2 size={12} className="text-red-400"/></button></td>
            </tr>))}</tbody>
        </table></div>
      )}
    </div>
  );
}
