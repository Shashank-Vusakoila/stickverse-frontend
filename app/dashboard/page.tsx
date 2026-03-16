'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { orderAPI, authAPI } from '@/utils/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-600',
};

export default function DashboardPage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [tab, setTab] = useState('orders');
  const [loading, setLoading] = useState(true);
  const [editName, setEditName] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) { router.push('/login'); return; }
    const load = async () => {
      try {
        const [o, p] = await Promise.all([orderAPI.getMyOrders(), authAPI.getProfile()]);
        setOrders(o.data);
        setProfile(p.data);
        setEditName(p.data.name);
      } catch {}
      setLoading(false);
    };
    load();
  }, [user]);

  const saveProfile = async () => {
    setSaving(true);
    try {
      await authAPI.updateProfile({ name: editName });
      toast.success('Profile updated!');
    } catch { toast.error('Failed to save'); }
    setSaving(false);
  };

  if (!user) return null;

  const TABS = [
    { key: 'orders', label: '📦 Orders' },
    { key: 'wishlist', label: '❤️ Wishlist' },
    { key: 'profile', label: '👤 Profile' },
  ];

  return (
    <main>
      <Navbar />
      <div className="pt-24 min-h-screen bg-brand-gray">
        <div className="container-custom py-10">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-brand-yellow rounded-2xl flex items-center justify-center font-black text-2xl text-brand-dark">
              {user.name[0]}
            </div>
            <div>
              <h1 className="text-2xl font-black">{user.name}</h1>
              <p className="text-brand-muted">{user.email}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 bg-white p-1.5 rounded-2xl w-fit shadow-card">
            {TABS.map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tab === t.key ? 'bg-brand-yellow text-brand-dark shadow-sm' : 'text-brand-muted hover:text-brand-dark'
                }`}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Orders Tab */}
          {tab === 'orders' && (
            <div>
              {loading ? (
                <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
              ) : orders.length === 0 ? (
                <div className="card p-16 text-center">
                  <p className="text-5xl mb-4">📦</p>
                  <h3 className="font-black text-xl mb-2">No orders yet</h3>
                  <p className="text-brand-muted mb-6">Start shopping to see your orders here</p>
                  <Link href="/stickers" className="btn-primary">Browse Stickers</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <motion.div key={order._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-5">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-sm text-brand-muted">Order #{order._id.slice(-8).toUpperCase()}</p>
                          <p className="text-xs text-brand-muted">{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`badge ${STATUS_COLORS[order.status] || ''}`}>{order.status}</span>
                          <span className="font-black">${order.total.toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="flex gap-3 flex-wrap">
                        {order.items?.map((item: any) => (
                          <div key={item._id} className="flex items-center gap-2 bg-brand-gray rounded-xl px-3 py-2">
                            <p className="text-sm font-semibold">{item.product?.title}</p>
                            <span className="text-xs text-brand-muted">×{item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      {order.trackingNumber && (
                        <p className="text-xs text-brand-muted mt-3">Tracking: {order.trackingNumber}</p>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Wishlist Tab */}
          {tab === 'wishlist' && (
            <div>
              {profile?.wishlist?.length === 0 ? (
                <div className="card p-16 text-center">
                  <p className="text-5xl mb-4">❤️</p>
                  <h3 className="font-black text-xl mb-2">Wishlist is empty</h3>
                  <Link href="/stickers" className="btn-primary mt-4 inline-block">Browse Stickers</Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {profile?.wishlist?.map((p: any) => (
                    <Link key={p._id} href={`/product/${p._id}`} className="card p-4 group hover:shadow-card-hover transition-shadow">
                      <div className="aspect-square bg-brand-gray rounded-2xl overflow-hidden mb-3">
                        <img src={p.images?.[0] || `https://picsum.photos/seed/${p._id}/200`} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <p className="font-bold text-sm truncate">{p.title}</p>
                      <p className="font-black text-brand-yellow">${p.price?.toFixed(2)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Profile Tab */}
          {tab === 'profile' && (
            <div className="max-w-md">
              <div className="card p-8">
                <h2 className="font-black text-xl mb-6">Edit Profile</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input value={editName} onChange={(e) => setEditName(e.target.value)} className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input value={user.email} disabled className="input opacity-50 cursor-not-allowed" />
                  </div>
                  <button onClick={saveProfile} disabled={saving} className="btn-primary w-full">
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
                <div className="mt-6 pt-6 border-t border-brand-border">
                  <button onClick={() => { logout(); router.push('/'); }} className="text-red-500 text-sm font-semibold hover:text-red-700 transition-colors">
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
