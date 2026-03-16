'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { productAPI } from '@/utils/api';

const CATEGORIES = ['All', 'Tech', 'Brand', 'Minimal', 'Abstract', 'Gaming', 'Food', 'Fashion'];

export default function LogosPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('popular');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const params: any = { type: 'logo', sort };
        if (category !== 'All') params.category = category;
        const res = await productAPI.getAll(params);
        setProducts(res.data.products || []);
      } catch {}
      setLoading(false);
    };
    load();
  }, [category, sort]);

  return (
    <main>
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-b from-purple-50 to-white py-14">
          <div className="container-custom text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-black mb-3">
              💎 Logo Marketplace
            </motion.h1>
            <p className="text-brand-muted text-lg">Professional logos with full commercial licensing</p>
          </div>
        </div>

        <div className="container-custom py-10">
          <div className="flex gap-4 flex-wrap justify-between mb-8 items-center">
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    category === c ? 'bg-brand-dark text-white' : 'bg-brand-gray text-brand-muted hover:bg-brand-border'
                  }`}>
                  {c}
                </button>
              ))}
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input w-auto">
              <option value="popular">Popular</option>
              <option value="latest">Latest</option>
              <option value="price_asc">Price ↑</option>
              <option value="price_desc">Price ↓</option>
            </select>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => <div key={i} className="skeleton aspect-square rounded-3xl" />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🏷️</p>
              <p className="text-brand-muted">No logos found. Seed your database first.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((p, i) => (
                <motion.div key={p._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
