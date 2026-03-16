'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const { user, logout } = useAuthStore();
  const count = useCartStore((s) => s.count());
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ALT+A shortcut for admin
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'a') router.push('/admin/login');
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [router]);

  const handleLogout = () => {
    logout();
    setUserMenu(false);
    router.push('/');
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-card border-b border-brand-border' : 'bg-transparent'
      }`}
    >
      <div className="container-custom flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img src="https://res.cloudinary.com/dypltmckv/image/upload/v1773682538/Stickverse_s1g4zo.png"
           alt="StickVerse" 
           className="h-8 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/stickers" className="btn-ghost text-sm">Stickers</Link>
          <Link href="/logos" className="btn-ghost text-sm">Logos</Link>
          <Link href="/create" className="btn-ghost text-sm">Create</Link>
          <Link href="/creators" className="btn-ghost text-sm">Creators</Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link href="/cart" className="relative p-2 rounded-xl hover:bg-brand-gray transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
            {count > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-brand-yellow text-brand-dark text-xs font-bold rounded-full flex items-center justify-center"
              >
                {count}
              </motion.span>
            )}
          </Link>

          {/* User */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenu(!userMenu)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-brand-gray transition-colors"
              >
                <div className="w-7 h-7 bg-brand-yellow rounded-full flex items-center justify-center font-bold text-sm text-brand-dark">
                  {user.name[0].toUpperCase()}
                </div>
                <span className="hidden sm:block text-sm font-semibold">{user.name.split(' ')[0]}</span>
              </button>

              <AnimatePresence>
                {userMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-12 w-52 card border border-brand-border p-2 shadow-card-hover"
                  >
                    <div className="px-3 py-2 border-b border-brand-border mb-2">
                      <p className="font-bold text-sm">{user.name}</p>
                      <p className="text-xs text-brand-muted">{user.email}</p>
                    </div>
                    <Link href="/dashboard" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-3 py-2 text-sm rounded-xl hover:bg-brand-gray transition-colors">
                      📦 My Orders
                    </Link>
                    <Link href="/dashboard/wishlist" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-3 py-2 text-sm rounded-xl hover:bg-brand-gray transition-colors">
                      ❤️ Wishlist
                    </Link>
                    {user.isCreator && (
                      <Link href="/creator" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-3 py-2 text-sm rounded-xl hover:bg-brand-gray transition-colors">
                        🎨 Creator Dashboard
                      </Link>
                    )}
                    {user.role === 'admin' && (
                      <Link href="/admin" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-3 py-2 text-sm rounded-xl hover:bg-brand-gray transition-colors text-red-600 font-semibold">
                        ⚙️ Admin Panel
                      </Link>
                    )}
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-xl hover:bg-red-50 text-red-500 transition-colors mt-1 border-t border-brand-border">
                      🚪 Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link href="/login" className="btn-ghost text-sm">Sign In</Link>
              <Link href="/register" className="btn-primary text-sm py-2 px-4">Get Started</Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button className="md:hidden p-2 rounded-xl hover:bg-brand-gray" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="w-5 h-5 flex flex-col justify-center gap-1.5">
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`}/>
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-brand-border bg-white/95 backdrop-blur-xl"
          >
            <div className="container-custom py-4 flex flex-col gap-1">
              <Link href="/stickers" className="btn-ghost text-sm text-left" onClick={() => setMenuOpen(false)}>Stickers</Link>
              <Link href="/logos" className="btn-ghost text-sm text-left" onClick={() => setMenuOpen(false)}>Logos</Link>
              <Link href="/create" className="btn-ghost text-sm text-left" onClick={() => setMenuOpen(false)}>Create</Link>
              <Link href="/creators" className="btn-ghost text-sm text-left" onClick={() => setMenuOpen(false)}>Creators</Link>
              {!user && (
                <div className="flex gap-2 pt-2 border-t border-brand-border mt-2">
                  <Link href="/login" className="btn-secondary text-sm flex-1 text-center" onClick={() => setMenuOpen(false)}>Sign In</Link>
                  <Link href="/register" className="btn-primary text-sm flex-1 text-center" onClick={() => setMenuOpen(false)}>Get Started</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
