'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { productAPI } from '@/utils/api';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const addItem = useCartStore((s) => s.addItem);
  const { user } = useAuthStore();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await productAPI.getOne(id as string);
        setData(res.data);
      } catch { router.push('/stickers'); }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addItem({
        _id: data.product._id,
        title: data.product.title,
        price: data.product.price,
        image: data.product.images[0],
        type: data.product.type,
      });
    }
    toast.success(`${qty}x ${data.product.title} added! 🛒`);
  };

  const handleWishlist = async () => {
    if (!user) { router.push('/login'); return; }
    await productAPI.toggleWishlist(data.product._id);
    toast.success('Wishlist updated ❤️');
  };

  const submitReview = async () => {
    if (!user) { router.push('/login'); return; }
    if (!reviewText.trim()) return;
    try {
      await productAPI.addReview(data.product._id, { rating: reviewRating, comment: reviewText });
      toast.success('Review submitted! ⭐');
      setReviewText('');
      const res = await productAPI.getOne(id as string);
      setData(res.data);
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Failed to submit');
    }
  };

  if (loading) return (
    <main><Navbar />
      <div className="pt-24 container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="skeleton aspect-square rounded-3xl" />
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-8 rounded-xl" />)}
          </div>
        </div>
      </div>
    </main>
  );

  const { product, reviews, related } = data;

  return (
    <main>
      <Navbar />
      <div className="pt-16">
        <div className="container-custom py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Images */}
            <div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="aspect-square rounded-3xl overflow-hidden bg-brand-gray mb-4">
                <img
                  src={product.images[activeImg] || `https://picsum.photos/seed/${product._id}/600/600`}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img: string, i: number) => (
                    <button key={i} onClick={() => setActiveImg(i)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${activeImg === i ? 'border-brand-yellow' : 'border-transparent'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <div className="flex gap-2 mb-3">
                <span className={`badge ${product.type === 'sticker' ? 'badge-yellow' : 'badge-blue'}`}>
                  {product.type}
                </span>
                {product.trending && <span className="badge-yellow">🔥 Trending</span>}
              </div>

              <h1 className="text-3xl font-black mb-2">{product.title}</h1>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map((s) => (
                    <span key={s} className={s <= Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-200'}>★</span>
                  ))}
                </div>
                <span className="text-brand-muted text-sm">{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
                <span className="text-brand-muted text-sm">· {product.sales} sold</span>
              </div>

              <div className="flex items-center gap-3 mb-6 p-4 bg-brand-gray rounded-2xl">
                <div className="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center font-bold text-brand-dark">
                  {product.creator?.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm">{product.creator?.name}</p>
                  <p className="text-xs text-brand-muted">Creator</p>
                </div>
              </div>

              <p className="text-brand-muted leading-relaxed mb-6">{product.description}</p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-black">${product.price.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center border border-brand-border rounded-xl overflow-hidden">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 hover:bg-brand-gray transition-colors font-bold">−</button>
                  <span className="px-4 py-3 font-bold border-x border-brand-border">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="px-4 py-3 hover:bg-brand-gray transition-colors font-bold">+</button>
                </div>
                <motion.button whileTap={{ scale: 0.97 }} onClick={handleAddToCart} className="btn-primary flex-1">
                  Add to Cart 🛒
                </motion.button>
                <button onClick={handleWishlist} className="btn-secondary p-3">❤️</button>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-6">
                {['🔒 Secure Checkout', '📁 Instant Download', '⭐ Top Rated'].map((f) => (
                  <div key={f} className="text-center p-3 bg-brand-gray rounded-2xl">
                    <p className="text-xs font-semibold text-brand-muted">{f}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-16">
            <h2 className="text-2xl font-black mb-6">Reviews ({reviews?.length || 0})</h2>

            {user && (
              <div className="card p-6 mb-8">
                <h3 className="font-bold mb-4">Leave a Review</h3>
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map((s) => (
                    <button key={s} onClick={() => setReviewRating(s)}>
                      <span className={`text-2xl ${s <= reviewRating ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                    </button>
                  ))}
                </div>
                <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience..."
                  className="input mb-3 resize-none" rows={3}
                />
                <button onClick={submitReview} className="btn-primary text-sm">Submit Review</button>
              </div>
            )}

            <div className="space-y-4">
              {reviews?.map((r: any) => (
                <div key={r._id} className="card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-brand-yellow rounded-full flex items-center justify-center font-bold text-sm">{r.user?.name[0]}</div>
                    <div>
                      <p className="font-bold text-sm">{r.user?.name}</p>
                      <div className="flex">{[1,2,3,4,5].map((s) => <span key={s} className={`text-xs ${s <= r.rating ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>)}</div>
                    </div>
                  </div>
                  <p className="text-brand-muted text-sm">{r.comment}</p>
                </div>
              ))}
              {!reviews?.length && <p className="text-brand-muted text-center py-8">No reviews yet. Be the first!</p>}
            </div>
          </div>

          {/* Related */}
          {related?.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-black mb-6">Related Products</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {related.map((p: any) => <ProductCard key={p._id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
