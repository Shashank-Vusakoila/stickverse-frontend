'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission (wire to your email API / Resend / Nodemailer)
    await new Promise((r) => setTimeout(r, 1500));
    toast.success('Message sent! We\'ll reply within 24 hours. 📬');
    setForm({ name: '', email: '', subject: '', message: '' });
    setLoading(false);
  };

  return (
    <main>
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-b from-yellow-50 to-white py-14">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-3">Get in Touch</h1>
            <p className="text-brand-muted text-lg">We respond within 24 hours</p>
          </div>
        </div>

        <div className="container-custom py-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Info */}
            <div className="space-y-6">
              {[
                { icon: '📧', title: 'Email', value: 'hello@stickverse.com' },
                { icon: '📱', title: 'Support Hours', value: 'Mon–Fri, 9am–6pm IST' },
                { icon: '⚡', title: 'Response Time', value: 'Within 24 hours' },
              ].map((c) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="card p-5 flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-brand-yellow/20 rounded-2xl flex items-center justify-center text-2xl">
                    {c.icon}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{c.title}</p>
                    <p className="text-brand-muted text-sm">{c.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Form */}
            <div className="md:col-span-2">
              <div className="card p-8">
                <h2 className="font-black text-xl mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Name</label>
                      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name" className="input" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@email.com" className="input" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Subject</label>
                    <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input" required>
                      <option value="">Select a topic</option>
                      <option value="order">Order Issue</option>
                      <option value="creator">Creator Application</option>
                      <option value="billing">Billing</option>
                      <option value="technical">Technical Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Message</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we help you?" className="input resize-none" rows={5} required />
                  </div>
                  <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.97 }}
                    className="btn-primary w-full py-4 disabled:opacity-60">
                    {loading ? 'Sending...' : 'Send Message →'}
                  </motion.button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
