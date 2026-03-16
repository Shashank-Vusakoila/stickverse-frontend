'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { authAPI } from '@/utils/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuthStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.login(form);
      setUser(res.data);
      toast.success(`Welcome back, ${res.data.name}! 👋`);
      if (res.data.role === 'admin') router.push('/admin');
      else router.push('/dashboard');
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 via-white to-white px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-yellow rounded-2xl flex items-center justify-center font-black text-brand-dark">S</div>
            <span className="font-black text-2xl">StickVerse</span>
          </Link>
          <h1 className="text-3xl font-black mb-2">Welcome back</h1>
          <p className="text-brand-muted">Sign in to your account</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@email.com" className="input" required />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••" className="input" required />
            </div>
            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.97 }}
              className="btn-primary w-full py-4 text-base disabled:opacity-60">
              {loading ? 'Signing in...' : 'Sign In →'}
            </motion.button>
          </form>

          <div className="mt-6 pt-6 border-t border-brand-border text-center">
            <p className="text-brand-muted text-sm">
              Don't have an account?{' '}
              <Link href="/register" className="text-brand-dark font-bold hover:text-brand-yellow transition-colors">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
