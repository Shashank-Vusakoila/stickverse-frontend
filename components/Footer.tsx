'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Footer() {
  const router = useRouter();

  return (
    <footer className="bg-brand-dark text-white mt-auto">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="https://res.cloudinary.com/dypltmckv/image/upload/v1773682538/Stickverse_s1g4zo.png"
               alt="StickVerse" 
               className="h-8 w-auto" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              The premium marketplace for stickers, logos, and digital design assets. ESTD. 2026.
            </p>
          </div>

          {/* Marketplace */}
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wider uppercase text-white/40">Marketplace</h4>
            <ul className="space-y-3">
              <li><Link href="/stickers" className="text-white/60 hover:text-white text-sm transition-colors">Browse Stickers</Link></li>
              <li><Link href="/logos" className="text-white/60 hover:text-white text-sm transition-colors">Browse Logos</Link></li>
              <li><Link href="/create" className="text-white/60 hover:text-white text-sm transition-colors">Custom Creator</Link></li>
              <li><Link href="/creators" className="text-white/60 hover:text-white text-sm transition-colors">Top Creators</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wider uppercase text-white/40">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/contact" className="text-white/60 hover:text-white text-sm transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-white/60 hover:text-white text-sm transition-colors">FAQ</Link></li>
              <li><Link href="/creator/apply" className="text-white/60 hover:text-white text-sm transition-colors">Become a Creator</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wider uppercase text-white/40">Stay Updated</h4>
            <p className="text-white/50 text-sm mb-4">Get new drops and exclusive deals.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-yellow"
              />
              <button className="bg-brand-yellow text-brand-dark font-bold px-4 py-2 rounded-xl hover:bg-yellow-400 transition-colors text-sm">
                Go
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">© 2026 StickVerse. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-white/30 hover:text-white/60 text-xs transition-colors">Privacy</Link>
            <Link href="/terms" className="text-white/30 hover:text-white/60 text-xs transition-colors">Terms</Link>
            {/* Hidden admin shortcut — tiny dot in footer */}
            <button
              onClick={() => router.push('/admin/login')}
              title="©"
              className="w-2 h-2 rounded-full bg-white/10 hover:bg-brand-yellow/50 transition-colors cursor-default"
              aria-label="admin"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
