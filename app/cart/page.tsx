'use client';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCartStore } from '@/store/cartStore';

export default function CartPage() {
  const { items, removeItem, updateQty, total, clearCart } = useCartStore();

  return (
    <main>
      <Navbar />
      <div className="pt-24 min-h-screen">
        <div className="container-custom py-10">
          <h1 className="text-3xl font-black mb-8">🛒 Your Cart</h1>

          {items.length === 0 ? (
            <div className="text-center py-24">
              <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-8xl mb-6">🛒</motion.div>
              <h2 className="text-2xl font-black mb-3">Your cart is empty</h2>
              <p className="text-brand-muted mb-8">Discover amazing stickers and logos</p>
              <Link href="/stickers" className="btn-primary">Browse Stickers →</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item._id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="card p-4 flex gap-4 items-center"
                    >
                      <div className="w-20 h-20 rounded-2xl overflow-hidden bg-brand-gray flex-shrink-0">
                        <img src={item.image || `https://picsum.photos/seed/${item._id}/80/80`} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold truncate">{item.title}</p>
                        <p className="text-brand-muted text-sm capitalize">{item.type}</p>
                        <p className="font-black text-brand-yellow mt-1">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-brand-border rounded-xl overflow-hidden">
                          <button onClick={() => updateQty(item._id, item.quantity - 1)} className="px-3 py-2 hover:bg-brand-gray text-sm font-bold">−</button>
                          <span className="px-3 py-2 text-sm font-bold border-x border-brand-border">{item.quantity}</span>
                          <button onClick={() => updateQty(item._id, item.quantity + 1)} className="px-3 py-2 hover:bg-brand-gray text-sm font-bold">+</button>
                        </div>
                        <button onClick={() => removeItem(item._id)} className="p-2 rounded-xl hover:bg-red-50 text-red-400 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <button onClick={clearCart} className="text-sm text-red-400 hover:text-red-600 transition-colors">
                  Clear cart
                </button>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="card p-6 sticky top-24">
                  <h2 className="font-black text-xl mb-6">Order Summary</h2>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-muted">Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                      <span className="font-semibold">${total().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-muted">Processing fee</span>
                      <span className="font-semibold">$0.00</span>
                    </div>
                    <div className="border-t border-brand-border pt-3 flex justify-between font-black text-lg">
                      <span>Total</span>
                      <span>${total().toFixed(2)}</span>
                    </div>
                  </div>
                  <Link href="/checkout" className="btn-primary w-full text-center block text-base py-4">
                    Proceed to Checkout →
                  </Link>
                  <Link href="/stickers" className="btn-ghost w-full text-center block mt-3 text-sm">
                    Continue Shopping
                  </Link>
                  <div className="mt-6 p-4 bg-brand-gray rounded-2xl text-center">
                    <p className="text-xs text-brand-muted">🔒 Secure payment via Stripe</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
