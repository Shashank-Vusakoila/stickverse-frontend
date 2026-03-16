'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { orderAPI } from '@/utils/api';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const router = useRouter();

  const [shipping, setShipping] = useState({
    line1: '', city: '', state: '', country: 'IN', postalCode: '',
  });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [orderId, setOrderId] = useState('');

  if (!user) {
    return (
      <main>
        <Navbar />
        <div className="pt-24 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-5xl mb-4">🔒</p>
            <h2 className="text-2xl font-black mb-3">Sign in to checkout</h2>
            <Link href="/login" className="btn-primary">Sign In</Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  if (items.length === 0 && step !== 'success') {
    return (
      <main>
        <Navbar />
        <div className="pt-24 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-5xl mb-4">🛒</p>
            <h2 className="text-2xl font-black mb-3">Cart is empty</h2>
            <Link href="/stickers" className="btn-primary">Browse Stickers</Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const handlePlaceOrder = async () => {
    if (!shipping.line1 || !shipping.city || !shipping.postalCode) {
      toast.error('Please fill in all shipping details');
      return;
    }
    setLoading(true);
    try {
      // In production this would involve Stripe payment confirmation
      // For demo we simulate a successful payment
      const orderItems = items.map((i) => ({ productId: i._id, quantity: i.quantity }));

      // Create payment intent first (gets clientSecret for Stripe Elements in production)
      const intentRes = await orderAPI.createPaymentIntent({ items: orderItems });

      // Then create the order (in production, wait for Stripe webhook/confirmation)
      const orderRes = await orderAPI.create({
        items: orderItems,
        stripePaymentIntentId: intentRes.data.clientSecret?.split('_secret')[0] || 'demo',
        shippingAddress: shipping,
      });

      setOrderId(orderRes.data._id);
      clearCart();
      setStep('success');
      toast.success('Order placed successfully! 🎉');
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Order failed. Please try again.');
    }
    setLoading(false);
  };

  if (step === 'success') {
    return (
      <main>
        <Navbar />
        <div className="pt-24 min-h-screen flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center max-w-md px-4"
          >
            <div className="text-7xl mb-6 animate-bounce">🎉</div>
            <h1 className="text-4xl font-black mb-3">Order Confirmed!</h1>
            <p className="text-brand-muted mb-2">Order #{orderId.slice(-8).toUpperCase()}</p>
            <p className="text-brand-muted mb-8">
              Your order has been placed successfully. You'll receive a confirmation email shortly.
            </p>
            <div className="flex gap-3 justify-center">
              <Link href="/dashboard" className="btn-primary">View Orders</Link>
              <Link href="/stickers" className="btn-secondary">Shop More</Link>
            </div>
          </motion.div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <div className="pt-24 min-h-screen bg-brand-gray">
        <div className="container-custom py-10">
          <h1 className="text-3xl font-black mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping */}
              <div className="card p-6">
                <h2 className="font-black text-lg mb-5">📍 Shipping Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Address Line 1</label>
                    <input value={shipping.line1} onChange={(e) => setShipping({ ...shipping, line1: e.target.value })}
                      placeholder="123 Main Street, Apt 4" className="input" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">City</label>
                      <input value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                        placeholder="Hyderabad" className="input" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">State</label>
                      <input value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                        placeholder="Telangana" className="input" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Postal Code</label>
                      <input value={shipping.postalCode} onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                        placeholder="500001" className="input" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Country</label>
                      <select value={shipping.country} onChange={(e) => setShipping({ ...shipping, country: e.target.value })} className="input">
                        <option value="IN">India</option>
                        <option value="US">United States</option>
                        <option value="GB">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="AU">Australia</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment note */}
              <div className="card p-6">
                <h2 className="font-black text-lg mb-3">💳 Payment</h2>
                <div className="bg-brand-gray rounded-2xl p-4 flex items-center gap-3">
                  <span className="text-2xl">🔒</span>
                  <div>
                    <p className="font-semibold text-sm">Secure Payment via Stripe</p>
                    <p className="text-brand-muted text-xs">
                      In production: Connect your Stripe publishable key in .env.local to enable card payments.
                      Card details are handled securely by Stripe.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="card p-6 h-fit sticky top-24">
              <h2 className="font-black text-lg mb-5">Order Summary</h2>
              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item._id} className="flex gap-3 items-center">
                    <div className="w-10 h-10 bg-brand-gray rounded-xl flex-shrink-0 overflow-hidden">
                      <img src={item.image || `https://picsum.photos/seed/${item._id}/40`} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate">{item.title}</p>
                      <p className="text-xs text-brand-muted">×{item.quantity}</p>
                    </div>
                    <span className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-brand-border pt-4 space-y-2 mb-5">
                <div className="flex justify-between text-sm"><span className="text-brand-muted">Subtotal</span><span>${total().toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-brand-muted">Shipping</span><span className="text-green-600 font-semibold">Free</span></div>
                <div className="flex justify-between font-black text-lg pt-2 border-t border-brand-border">
                  <span>Total</span><span>${total().toFixed(2)}</span>
                </div>
              </div>
              <motion.button
                onClick={handlePlaceOrder}
                disabled={loading}
                whileTap={{ scale: 0.97 }}
                className="btn-primary w-full py-4 text-base disabled:opacity-60"
              >
                {loading ? 'Processing...' : `Place Order — $${total().toFixed(2)}`}
              </motion.button>
              <p className="text-xs text-center text-brand-muted mt-3">
                By placing an order you agree to our Terms of Service
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
