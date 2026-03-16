'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

interface Props {
  product: {
    _id: string;
    title: string;
    price: number;
    images: string[];
    type: string;
    rating: number;
    reviewCount: number;
    creator: { name: string; avatar?: string };
    sales: number;
    trending?: boolean;
    featured?: boolean;
  };
}

export default function ProductCard({ product }: Props) {
  const [hovered, setHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      _id: product._id,
      title: product.title,
      price: product.price,
      image: product.images[0] || '',
      type: product.type,
    });
    toast.success('Added to cart! 🛒');
  };

  const stars = Math.round(product.rating);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <Link href={`/product/${product._id}`}>
        <div className="card group cursor-pointer">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-brand-gray">
            <img
              src={product.images[0] || `https://picsum.photos/seed/${product._id}/400/400`}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-1.5">
              {product.trending && <span className="badge-yellow">🔥 Trending</span>}
              {product.featured && <span className="badge bg-purple-100 text-purple-700">⭐ Featured</span>}
            </div>
            {/* Quick Add */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
              transition={{ duration: 0.2 }}
              onClick={handleAddToCart}
              className="absolute bottom-3 left-3 right-3 bg-brand-dark text-white font-bold text-sm py-2.5 rounded-xl hover:bg-brand-yellow hover:text-brand-dark transition-colors"
            >
              + Add to Cart
            </motion.button>
          </div>

          {/* Info */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm leading-tight truncate">{product.title}</p>
                <p className="text-brand-muted text-xs mt-0.5">by {product.creator?.name}</p>
              </div>
              <span className="font-black text-sm whitespace-nowrap">${product.price.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-1">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className={`text-xs ${s <= stars ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                  ))}
                </div>
                <span className="text-xs text-brand-muted">({product.reviewCount})</span>
              </div>
              <span className="text-xs text-brand-muted">{product.sales} sold</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
