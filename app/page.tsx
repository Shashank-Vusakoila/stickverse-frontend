'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { productAPI } from '@/utils/api';

const FLOATING_STICKERS = [
  { emoji: '🚀', x: '10%', delay: 0 },
  { emoji: '⭐', x: '25%', delay: 1 },
  { emoji: '🎮', x: '75%', delay: 0.5 },
  { emoji: '😊', x: '88%', delay: 1.5 },
  { emoji: '🎨', x: '50%', delay: 0.8 },
  { emoji: '⚡', x: '65%', delay: 0.3 },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Browse or Create', desc: 'Explore thousands of premium sticker and logo designs, or fire up our custom creator tool.', icon: '🔍' },
  { step: '02', title: 'Customize & Order', desc: 'Personalize your design, pick your size, and add to cart in seconds.', icon: '✏️' },
  { step: '03', title: 'Instant Download', desc: 'Digital files delivered instantly. Physical stickers ship in 2–4 days.', icon: '📦' },
];

const TESTIMONIALS = [
  { name: 'Priya S.', role: 'Brand Designer', text: 'StickVerse changed how I source design assets. The quality is unmatched.', rating: 5 },
  { name: 'Aarav M.', role: 'Game Developer', text: 'I found the perfect gaming sticker pack for my stream. The creator was super responsive!', rating: 5 },
  { name: 'Zara K.', role: 'Content Creator', text: 'Sold 200+ sticker packs in my first month as a creator. Incredible platform.', rating: 5 },
];

export default function HomePage() {
  const [trending, setTrending] = useState<any[]>([]);
  const [featuredLogos, setFeaturedLogos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  useEffect(() => {
    const load = async () => {
      try {
        const [t, l] = await Promise.all([
          productAPI.getAll({ trending: true, type: 'sticker', limit: 4 }),
          productAPI.getAll({ type: 'logo', featured: true, limit: 4 }),
        ]);
        setTrending(t.data.products || []);
        setFeaturedLogos(l.data.products || []);
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  return (
    <main>
      <Navbar />

      {/* HERO */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-white via-yellow-50/30 to-white">
        {/* Floating stickers background */}
        <div className="absolute inset-0 pointer-events-none">
          {FLOATING_STICKERS.map((s, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl"
              style={{ left: s.x, top: '20%' }}
              animate={{ y: [0, -30, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 5 + i, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
            >
              {s.emoji}
            </motion.div>
          ))}
          {/* Big blurry circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-yellow/10 rounded-full blur-3xl" />
        </div>

        <motion.div style={{ y: heroY }} className="relative container-custom text-center pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="badge-yellow text-sm mb-6 inline-flex">
              ✨ Premium Design Marketplace — ESTD. 2026
            </span>

            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">
              Premium Stickers &<br />
              <span className="relative inline-block">
                Logos
                <motion.span
                  className="absolute bottom-0 left-0 right-0 h-4 bg-brand-yellow -z-10 rounded-sm"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                />
              </span>{' '}
              for Creators
            </h1>

            <p className="text-lg md:text-xl text-brand-muted max-w-2xl mx-auto mb-10">
              The ultimate marketplace for creators and brands. Browse thousands of premium stickers, logos, and digital assets — or build your own.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/stickers" className="btn-primary text-base px-8 py-4 inline-block">
                  Browse Stickers →
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/logos" className="btn-secondary text-base px-8 py-4 inline-block">
                  Explore Logos
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap justify-center gap-8 mt-16"
          >
            {[['10K+', 'Designs'], ['2K+', 'Creators'], ['50K+', 'Happy Buyers'], ['⭐ 4.9', 'Rating']].map(([val, label]) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-black">{val}</p>
                <p className="text-sm text-brand-muted">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* TRENDING STICKERS */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black">🔥 Trending Stickers</h2>
              <p className="text-brand-muted mt-1">What everyone's sticking on right now</p>
            </div>
            <Link href="/stickers?sort=trending" className="btn-secondary text-sm">View All →</Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton aspect-square rounded-3xl" />)}
            </div>
          ) : trending.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {trending.map((p, i) => (
                <motion.div key={p._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-brand-muted">
              <p className="text-4xl mb-3">🎨</p>
              <p>Products loading from your backend — run the seed script!</p>
            </div>
          )}
        </div>
      </section>

      {/* POPULAR LOGOS */}
      <section className="section bg-brand-gray">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black">💎 Popular Logos</h2>
              <p className="text-brand-muted mt-1">Professional logos for brands and creators</p>
            </div>
            <Link href="/logos" className="btn-secondary text-sm">View All →</Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton aspect-square rounded-3xl" />)}
            </div>
          ) : featuredLogos.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredLogos.map((p, i) => (
                <motion.div key={p._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-brand-muted">
              <p className="text-4xl mb-3">🏷️</p>
              <p>Logo products will appear after seeding your database</p>
            </div>
          )}
        </div>
      </section>

      {/* CUSTOM CREATOR PROMO */}
      <section className="section bg-brand-dark text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-zinc-900 to-brand-dark" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl" />
        <div className="relative container-custom flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="badge bg-brand-yellow/20 text-brand-yellow text-sm mb-6 inline-flex">✨ New Feature</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
              Design Your Own<br />Custom Sticker
            </h2>
            <p className="text-white/60 text-lg mb-8">
              Upload any image, remove background, add text, resize — then export as PNG or SVG. Your creativity, your rules.
            </p>
            <Link href="/create" className="btn-primary inline-block">
              Launch Creator Tool →
            </Link>
          </div>
          <div className="flex-1 relative">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="w-64 h-64 mx-auto bg-brand-yellow/20 rounded-[40px] flex items-center justify-center text-8xl"
            >
              🎨
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black mb-3">How It Works</h2>
            <p className="text-brand-muted">From browse to delivered in minutes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="card p-8 relative"
              >
                <span className="text-6xl font-black text-brand-yellow/20 absolute top-4 right-6">{step.step}</span>
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="font-black text-xl mb-2">{step.title}</h3>
                <p className="text-brand-muted leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section bg-brand-gray">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black mb-3">Loved by Creators</h2>
            <p className="text-brand-muted">Join 50,000+ happy customers worldwide</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex mb-3">
                  {[...Array(t.rating)].map((_, j) => <span key={j} className="text-brand-yellow">★</span>)}
                </div>
                <p className="text-brand-dark leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-brand-muted text-xs">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-yellow rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 text-9xl opacity-20 rotate-12 pointer-events-none">🚀</div>
            <h2 className="text-4xl font-black mb-3 text-brand-dark">Ready to sell your designs?</h2>
            <p className="text-brand-dark/70 mb-8 text-lg">Join 2,000+ creators earning from their passion.</p>
            <Link href="/register" className="bg-brand-dark text-white font-bold px-8 py-4 rounded-2xl hover:bg-zinc-800 transition-colors inline-block">
              Become a Creator →
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
