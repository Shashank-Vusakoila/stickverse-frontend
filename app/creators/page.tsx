'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { productAPI } from '@/utils/api';

export default function CreatorsPage() {
  const [creators, setCreators] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        // Fetch products and extract unique creators
        const res = await productAPI.getAll({ limit: 50, sort: 'popular' });
        const products = res.data.products || [];
        const creatorMap: Record<string, any> = {};
        products.forEach((p: any) => {
          if (p.creator && !creatorMap[p.creator._id]) {
            creatorMap[p.creator._id] = {
              ...p.creator,
              productCount: 0,
              totalSales: 0,
              topProducts: [],
            };
          }
          if (p.creator && creatorMap[p.creator._id]) {
            creatorMap[p.creator._id].productCount++;
            creatorMap[p.creator._id].totalSales += p.sales || 0;
            if (creatorMap[p.creator._id].topProducts.length < 3) {
              creatorMap[p.creator._id].topProducts.push(p);
            }
          }
        });
        setCreators(Object.values(creatorMap));
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  return (
    <main>
      <Navbar />
      <div className="pt-16">
        {/* Header */}
        <div className="bg-gradient-to-b from-purple-50 to-white py-14">
          <div className="container-custom text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-black mb-3">
              🎭 Creator Marketplace
            </motion.h1>
            <p className="text-brand-muted text-lg mb-8">
              Discover talented designers from around the world
            </p>
            <Link href="/creator/apply" className="btn-primary px-8 py-4 inline-block">
              Become a Creator →
            </Link>
          </div>
        </div>

        <div className="container-custom py-12">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton h-64 rounded-3xl" />
              ))}
            </div>
          ) : creators.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🎨</p>
              <h3 className="font-black text-2xl mb-3">No creators yet</h3>
              <p className="text-brand-muted mb-6">Be the first creator on StickVerse!</p>
              <Link href="/creator/apply" className="btn-primary">Apply Now</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creators.map((creator, i) => (
                <motion.div
                  key={creator._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="card p-6 hover:shadow-card-hover transition-shadow"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 bg-brand-yellow rounded-2xl flex items-center justify-center font-black text-xl text-brand-dark flex-shrink-0">
                      {creator.name?.[0] || '?'}
                    </div>
                    <div>
                      <h3 className="font-black text-lg">{creator.name}</h3>
                      <p className="text-brand-muted text-sm">{creator.productCount} designs · {creator.totalSales} sales</p>
                    </div>
                  </div>

                  {/* Top products preview */}
                  {creator.topProducts.length > 0 && (
                    <div className="flex gap-2 mb-5">
                      {creator.topProducts.map((p: any) => (
                        <div key={p._id} className="flex-1 aspect-square bg-brand-gray rounded-xl overflow-hidden">
                          <img
                            src={p.images?.[0] || `https://picsum.photos/seed/${p._id}/100`}
                            alt={p.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <Link
                    href={`/stickers?creator=${creator._id}`}
                    className="btn-secondary w-full text-center block text-sm"
                  >
                    View Designs →
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Become a creator CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-brand-dark rounded-3xl p-12 text-white text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl" />
            <div className="relative">
              <p className="text-4xl mb-4">🚀</p>
              <h2 className="text-3xl font-black mb-3">Start selling your designs</h2>
              <p className="text-white/60 mb-8">Join our creator program and earn from every sale. Apply today!</p>
              <Link href="/creator/apply" className="btn-primary inline-block px-8 py-4">
                Apply to be a Creator
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
