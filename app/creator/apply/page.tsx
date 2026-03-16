'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuthStore } from '@/store/authStore';
import api from '@/utils/api';
import toast from 'react-hot-toast';

export default function CreatorApplyPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ portfolio: '', bio: '', category: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { router.push('/register'); return; }
    setLoading(true);
    try {
      await api.put('/auth/profile', { isCreator: true, ...form });
      toast.success('Application submitted! We\'ll review it shortly.');
      setSubmitted(true);
    } catch {
      toast.error('Failed to submit. Try again.');
    }
    setLoading(false);
  };

  return (
    <main>
      <Navbar />
      <div className="pt-24 min-h-screen bg-brand-gray">
        <div className="container-custom py-12 max-w-2xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card p-12 text-center"
            >
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-black mb-3">Application Submitted!</h2>
              <p className="text-brand-muted mb-6">
                Our team will review your application and approve you within 24–48 hours.
                You'll be notified once your creator account is activated.
              </p>
              <button onClick={() => router.push('/')} className="btn-primary">
                Back to Home
              </button>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-10">
                <h1 className="text-4xl font-black mb-3">🎨 Become a Creator</h1>
                <p className="text-brand-muted text-lg">Share your designs and earn from every sale</p>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-3 gap-4 mb-10">
                {[
                  { icon: '💰', title: 'Earn 70%', desc: 'Royalty on every sale' },
                  { icon: '🌍', title: 'Global Reach', desc: 'Sell to 50K+ buyers' },
                  { icon: '📊', title: 'Analytics', desc: 'Track your performance' },
                ].map((b) => (
                  <div key={b.title} className="card p-4 text-center">
                    <p className="text-2xl mb-2">{b.icon}</p>
                    <p className="font-black text-sm">{b.title}</p>
                    <p className="text-brand-muted text-xs">{b.desc}</p>
                  </div>
                ))}
              </div>

              {!user ? (
                <div className="card p-8 text-center">
                  <p className="text-brand-muted mb-4">You need an account to apply as a creator.</p>
                  <div className="flex gap-3 justify-center">
                    <button onClick={() => router.push('/register')} className="btn-primary">Create Account</button>
                    <button onClick={() => router.push('/login')} className="btn-secondary">Sign In</button>
                  </div>
                </div>
              ) : (
                <div className="card p-8">
                  <h2 className="font-black text-xl mb-6">Creator Application</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Portfolio / Social Link</label>
                      <input
                        type="url"
                        placeholder="https://your-portfolio.com"
                        value={form.portfolio}
                        onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                        className="input"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Primary Design Category</label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="input"
                        required
                      >
                        <option value="">Select a category</option>
                        {['Stickers', 'Logos', 'Gaming', 'Anime', 'Minimal', 'Typography', 'Illustration'].map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Tell us about yourself</label>
                      <textarea
                        placeholder="Brief bio about your design style and experience..."
                        value={form.bio}
                        onChange={(e) => setForm({ ...form, bio: e.target.value })}
                        className="input resize-none"
                        rows={4}
                        required
                      />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary w-full py-4">
                      {loading ? 'Submitting...' : 'Submit Application →'}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
