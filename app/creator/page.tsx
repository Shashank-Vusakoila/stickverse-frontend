'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { productAPI } from '@/utils/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function CreatorDashboard() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [tab, setTab] = useState('products');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', type: 'sticker',
    price: '', category: '', tags: '', images: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) { router.push('/login'); return; }
    if (!user.isCreator) { router.push('/creator/apply'); return; }
    const load = async () => {
      try {
        const res = await productAPI.getAll({ creator: user._id, limit: 50 });
        setProducts(res.data.products || []);
      } catch {}
      setLoading(false);
    };
    load();
  }, [user]);

  const submitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await productAPI.create({
        ...form,
        price: parseFloat(form.price),
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        images: form.images ? [form.images] : [],
      });
      toast.success('Product submitted for review! ✅');
      setShowForm(false);
      setForm({ title: '', description: '', type: 'sticker', price: '', category: '', tags: '', images: '' });
      const res = await productAPI.getAll({ creator: user?._id, limit: 50 });
      setProducts(res.data.products || []);
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Failed to create product');
    }
    setSubmitting(false);
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    await productAPI.delete(id);
    setProducts((prev) => prev.filter((p) => p._id !== id));
    toast.success('Product deleted');
  };

  const totalSales = products.reduce((a, p) => a + (p.sales || 0), 0);
  const totalRevenue = products.reduce((a, p) => a + (p.sales || 0) * p.price * 0.7, 0);

  if (!user) return null;

  return (
    <main>
      <Navbar />
      <div className="pt-24 min-h-screen bg-brand-gray">
        <div className="container-custom py-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-black">🎨 Creator Dashboard</h1>
              <p className="text-brand-muted mt-1">Manage your designs and track earnings</p>
            </div>
            <button onClick={() => setShowForm(!showForm)} className="btn-primary">
              {showForm ? '✕ Cancel' : '+ Upload Design'}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Designs', value: products.length, icon: '🎨' },
              { label: 'Approved', value: products.filter((p) => p.approved).length, icon: '✅' },
              { label: 'Total Sales', value: totalSales, icon: '🛒' },
              { label: 'Earnings (70%)', value: `$${totalRevenue.toFixed(2)}`, icon: '💰' },
            ].map((s) => (
              <div key={s.label} className="card p-5">
                <p className="text-2xl mb-1">{s.icon}</p>
                <p className="text-2xl font-black">{s.value}</p>
                <p className="text-brand-muted text-sm">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Upload Form */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-8 mb-8"
            >
              <h2 className="font-black text-xl mb-6">Upload New Design</h2>
              <form onSubmit={submitProduct} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">Title *</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Amazing Sticker Pack" className="input" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Type *</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input">
                    <option value="sticker">Sticker</option>
                    <option value="logo">Logo</option>
                    <option value="digital">Digital Asset</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Price (USD) *</label>
                  <input type="number" step="0.01" min="0.99" value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="4.99" className="input" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Category *</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input" required>
                    <option value="">Select category</option>
                    {['Gaming', 'Anime', 'Memes', 'Minimal', 'Tech', 'Space', 'Brand', 'Nature', 'Abstract'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Image URL (Cloudinary URL)</label>
                  <input value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })}
                    placeholder="https://res.cloudinary.com/your-cloud/image/upload/v.../..." className="input" />
                  <p className="text-xs text-brand-muted mt-1">Upload to Cloudinary first, paste the URL here</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Tags (comma separated)</label>
                  <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    placeholder="gaming, retro, pixel" className="input" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Description *</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe your design pack..." className="input resize-none" rows={3} required />
                </div>
                <div className="md:col-span-2 flex gap-3">
                  <button type="submit" disabled={submitting} className="btn-primary px-8">
                    {submitting ? 'Submitting...' : 'Submit for Review →'}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-secondary px-8">Cancel</button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Products */}
          <div className="card overflow-hidden">
            <div className="p-5 border-b border-brand-border">
              <h2 className="font-black">My Designs ({products.length})</h2>
            </div>
            {loading ? (
              <div className="p-6 space-y-3">
                {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 rounded-2xl" />)}
              </div>
            ) : products.length === 0 ? (
              <div className="p-16 text-center">
                <p className="text-4xl mb-3">🎨</p>
                <p className="text-brand-muted">No designs yet. Upload your first one!</p>
              </div>
            ) : (
              <div className="divide-y divide-brand-border">
                {products.map((p) => (
                  <div key={p._id} className="flex items-center gap-4 p-4 hover:bg-brand-gray transition-colors">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-brand-gray flex-shrink-0">
                      <img src={p.images?.[0] || `https://picsum.photos/seed/${p._id}/50`} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate">{p.title}</p>
                      <p className="text-brand-muted text-xs">{p.type} · {p.category} · ${p.price}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`badge text-xs ${p.approved ? 'badge-green' : 'bg-yellow-100 text-yellow-700'}`}>
                        {p.approved ? 'Live' : 'Pending'}
                      </span>
                      <span className="text-xs text-brand-muted">{p.sales} sales</span>
                      <button onClick={() => deleteProduct(p._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
