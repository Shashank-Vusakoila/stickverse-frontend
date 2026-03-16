'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { adminAPI } from '@/utils/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [pendingProducts, setPendingProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') { router.push('/admin/login'); return; }
    const load = async () => {
      try {
        const [s, u, p, o] = await Promise.all([
          adminAPI.getStats(),
          adminAPI.getUsers(),
          adminAPI.getPendingProducts(),
          adminAPI.getAllOrders(),
        ]);
        setStats(s.data);
        setUsers(u.data);
        setPendingProducts(p.data);
        setOrders(o.data);
      } catch (e: any) {
        if (e.response?.status === 403) router.push('/admin/login');
      }
      setLoading(false);
    };
    load();
  }, [user]);

  const approveProduct = async (id: string) => {
    await adminAPI.approveProduct(id);
    setPendingProducts((prev) => prev.filter((p) => p._id !== id));
    toast.success('Product approved ✅');
  };

  const approveCreator = async (id: string) => {
    await adminAPI.approveCreator(id);
    setUsers((prev) => prev.map((u) => u._id === id ? { ...u, creatorApproved: true, role: 'creator' } : u));
    toast.success('Creator approved ✅');
  };

  const deleteUser = async (id: string) => {
    if (!confirm('Delete this user?')) return;
    await adminAPI.deleteUser(id);
    setUsers((prev) => prev.filter((u) => u._id !== id));
    toast.success('User deleted');
  };

  const updateOrderStatus = async (id: string, status: string) => {
    await adminAPI.updateOrderStatus(id, { status });
    setOrders((prev) => prev.map((o) => o._id === id ? { ...o, status } : o));
    toast.success('Order updated');
  };

  const TABS = ['overview', 'users', 'products', 'orders'];

  if (!user || user.role !== 'admin') return null;

  return (
    <main className="min-h-screen bg-brand-dark text-white">
      {/* Sidebar */}
      <div className="flex">
        <div className="w-56 min-h-screen bg-black/30 border-r border-white/10 flex flex-col p-6">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-brand-yellow rounded-xl flex items-center justify-center font-black text-sm text-brand-dark">S</div>
            <span className="font-black text-sm">Admin Panel</span>
          </div>
          <nav className="space-y-1 flex-1">
            {[
              { key: 'overview', label: '📊 Overview' },
              { key: 'users', label: '👥 Users' },
              { key: 'products', label: `🎨 Products ${pendingProducts.length > 0 ? `(${pendingProducts.length})` : ''}` },
              { key: 'orders', label: '📦 Orders' },
            ].map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tab === t.key ? 'bg-brand-yellow/20 text-brand-yellow' : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}>
                {t.label}
              </button>
            ))}
          </nav>
          <button onClick={() => { logout(); router.push('/'); }}
            className="text-red-400 text-sm font-semibold hover:text-red-300 transition-colors text-left px-4 py-2">
            🚪 Sign Out
          </button>
        </div>

        {/* Main */}
        <div className="flex-1 p-8">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-white/5 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <>
              {/* Overview */}
              {tab === 'overview' && (
                <div>
                  <h1 className="text-2xl font-black mb-8">Dashboard Overview</h1>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
                    {[
                      { label: 'Total Users', value: stats?.users || 0, icon: '👥' },
                      { label: 'Products', value: stats?.products || 0, icon: '🎨' },
                      { label: 'Orders', value: stats?.orders || 0, icon: '📦' },
                      { label: 'Revenue', value: `$${(stats?.revenue || 0).toFixed(2)}`, icon: '💰' },
                      { label: 'Pending Products', value: stats?.pendingProducts || 0, icon: '⏳', alert: true },
                      { label: 'Pending Creators', value: stats?.pendingCreators || 0, icon: '🎭', alert: true },
                    ].map((s) => (
                      <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className={`rounded-2xl p-5 border ${s.alert && Number(String(s.value).replace('$','')) > 0 ? 'border-brand-yellow/30 bg-brand-yellow/10' : 'border-white/10 bg-white/5'}`}>
                        <p className="text-2xl mb-2">{s.icon}</p>
                        <p className="text-2xl font-black">{s.value}</p>
                        <p className="text-white/40 text-xs mt-1">{s.label}</p>
                      </motion.div>
                    ))}
                  </div>

                  {pendingProducts.length > 0 && (
                    <div>
                      <h2 className="font-black text-lg mb-4">⏳ Pending Approvals</h2>
                      <div className="space-y-3">
                        {pendingProducts.slice(0, 3).map((p) => (
                          <div key={p._id} className="flex items-center gap-4 bg-white/5 rounded-2xl p-4">
                            <div className="w-12 h-12 bg-brand-gray rounded-xl flex-shrink-0 overflow-hidden">
                              <img src={p.images?.[0] || `https://picsum.photos/seed/${p._id}/50`} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-sm truncate">{p.title}</p>
                              <p className="text-white/40 text-xs">by {p.creator?.name} · {p.type}</p>
                            </div>
                            <button onClick={() => approveProduct(p._id)} className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-500/30 transition-colors">
                              Approve
                            </button>
                          </div>
                        ))}
                        {pendingProducts.length > 3 && (
                          <button onClick={() => setTab('products')} className="text-brand-yellow text-sm font-semibold">
                            View all {pendingProducts.length} pending →
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Users */}
              {tab === 'users' && (
                <div>
                  <h1 className="text-2xl font-black mb-6">Users ({users.length})</h1>
                  <div className="bg-white/5 rounded-2xl overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left p-4 text-white/40 font-semibold">User</th>
                          <th className="text-left p-4 text-white/40 font-semibold">Role</th>
                          <th className="text-left p-4 text-white/40 font-semibold">Joined</th>
                          <th className="text-left p-4 text-white/40 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="p-4">
                              <div>
                                <p className="font-semibold">{u.name}</p>
                                <p className="text-white/40 text-xs">{u.email}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className={`badge text-xs ${
                                u.role === 'admin' ? 'bg-red-500/20 text-red-400' :
                                u.role === 'creator' ? 'bg-purple-500/20 text-purple-400' :
                                'bg-white/10 text-white/60'
                              }`}>{u.role}</span>
                              {u.isCreator && !u.creatorApproved && (
                                <button onClick={() => approveCreator(u._id)} className="ml-2 text-xs text-brand-yellow hover:underline">Approve Creator</button>
                              )}
                            </td>
                            <td className="p-4 text-white/40 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                            <td className="p-4">
                              {u.role !== 'admin' && (
                                <button onClick={() => deleteUser(u._id)} className="text-red-400 text-xs hover:text-red-300 transition-colors">Delete</button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Products */}
              {tab === 'products' && (
                <div>
                  <h1 className="text-2xl font-black mb-6">Pending Products ({pendingProducts.length})</h1>
                  {pendingProducts.length === 0 ? (
                    <div className="text-center py-16 text-white/40">
                      <p className="text-4xl mb-3">✅</p>
                      <p>All products reviewed!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {pendingProducts.map((p) => (
                        <div key={p._id} className="flex items-center gap-5 bg-white/5 rounded-2xl p-5">
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-brand-gray flex-shrink-0">
                            <img src={p.images?.[0] || `https://picsum.photos/seed/${p._id}/80`} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold">{p.title}</p>
                            <p className="text-white/40 text-sm">by {p.creator?.name} · {p.type} · ${p.price}</p>
                          </div>
                          <button onClick={() => approveProduct(p._id)}
                            className="bg-brand-yellow text-brand-dark px-5 py-2 rounded-xl text-sm font-bold hover:bg-yellow-400 transition-colors">
                            Approve ✓
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Orders */}
              {tab === 'orders' && (
                <div>
                  <h1 className="text-2xl font-black mb-6">All Orders ({orders.length})</h1>
                  <div className="space-y-3">
                    {orders.map((o) => (
                      <div key={o._id} className="bg-white/5 rounded-2xl p-5 flex items-center gap-4">
                        <div className="flex-1">
                          <p className="font-bold text-sm">#{o._id.slice(-8).toUpperCase()}</p>
                          <p className="text-white/40 text-xs">{o.user?.name} · {new Date(o.createdAt).toLocaleDateString()}</p>
                        </div>
                        <span className="font-black">${o.total?.toFixed(2)}</span>
                        <select value={o.status}
                          onChange={(e) => updateOrderStatus(o._id, e.target.value)}
                          className="bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-yellow">
                          {['pending','processing','shipped','delivered','cancelled'].map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
