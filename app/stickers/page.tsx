'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { productAPI } from '@/utils/api';

const CATEGORIES = ['All', 'Gaming', 'Anime', 'Memes', 'Minimal', 'Tech', 'Space', 'Brand', 'Nature'];
const SORTS = [
  { value: 'latest', label: 'Latest' },
  { value: 'popular', label: 'Popular' },
  { value: 'trending', label: 'Trending' },
  { value: 'price_asc', label: 'Price ↑' },
  { value: 'price_desc', label: 'Price ↓' },
];

export default function StickersPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('latest');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params: any = { type: 'sticker', sort, page, limit: 12 };
      if (category !== 'All') params.category = category;
      if (search) params.search = search;
      const res = await productAPI.getAll(params);
      setProducts(res.data.products || []);
      setTotalPages(res.data.pages || 1);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, [category, sort, page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  return (
    <main>
      <Navbar />
      <div className="pt-16">
        {/* Header */}
        <div className="bg-gradient-to-b from-yellow-50 to-white py-14">
          <div className="container-custom text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-black mb-3">
              🏷️ Sticker Marketplace
            </motion.h1>
            <p className="text-brand-muted text-lg mb-8">Thousands of premium stickers from top creators</p>
            <form onSubmit={handleSearch} className="max-w-lg mx-auto flex gap-3">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search stickers..."
                className="input flex-1"
              />
              <button type="submit" className="btn-primary px-6">Search</button>
            </form>
          </div>
        </div>

        <div className="container-custom py-10">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 items-start sm:items-center justify-between">
            {/* Category tabs */}
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => { setCategory(c); setPage(1); }}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    category === c
                      ? 'bg-brand-yellow text-brand-dark shadow-glow-yellow'
                      : 'bg-brand-gray text-brand-muted hover:bg-brand-border'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value); setPage(1); }}
              className="input w-auto min-w-[140px]"
            >
              {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(12)].map((_, i) => <div key={i} className="skeleton aspect-[3/4] rounded-3xl" />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-brand-muted text-lg">No stickers found. Try a different filter.</p>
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-12">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${
                    page === i + 1 ? 'bg-brand-yellow text-brand-dark' : 'bg-brand-gray text-brand-muted hover:bg-brand-border'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
