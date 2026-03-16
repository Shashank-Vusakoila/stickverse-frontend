'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { authAPI } from '@/utils/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuthStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.login(form);
      if (res.data.role !== 'admin') {
        toast.error('Access denied. Admin only.');
        setLoading(false);
        return;
      }
      setUser(res.data);
      toast.success('Welcome, Admin! ⚙️');
      router.push('/admin');
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-brand-dark px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-yellow rounded-2xl flex items-center justify-center font-black text-2xl text-brand-dark mx-auto mb-4">⚙️</div>
          <h1 className="text-2xl font-black text-white">Admin Panel</h1>
          <p className="text-white/40 text-sm mt-1">StickVerse Administration</p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-white/60 mb-2">Admin Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@stickverse.com"
                className="w-full bg-white/10 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-brand-yellow text-sm"
                required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white/60 mb-2">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-white/10 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-brand-yellow text-sm"
                required />
            </div>
            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.97 }}
              className="w-full bg-brand-yellow text-brand-dark font-black py-3 rounded-2xl mt-2 hover:bg-yellow-400 transition-colors disabled:opacity-60">
              {loading ? 'Authenticating...' : 'Access Admin Panel →'}
            </motion.button>
          </form>
        </div>
        <p className="text-white/20 text-xs text-center mt-6">Press ESC to go back</p>
      </motion.div>
    </main>
  );
}
