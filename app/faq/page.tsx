'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const FAQS = [
  {
    q: 'What types of files do I receive?',
    a: 'Digital products are delivered as high-resolution PNG and/or SVG files instantly after purchase. Logos include source files (AI/EPS where applicable).',
  },
  {
    q: 'Can I use StickVerse designs for commercial projects?',
    a: 'Yes! All purchases include a standard commercial license. You can use the designs for personal and commercial projects. Check individual product pages for extended licensing options.',
  },
  {
    q: 'How do I become a creator?',
    a: 'Visit the Creator page and submit your application. Our team reviews applications within 24–48 hours. Once approved, you can upload and sell your designs immediately.',
  },
  {
    q: 'What is the creator revenue share?',
    a: 'Creators earn 70% of every sale. Payments are processed monthly via Stripe to your registered bank account or card.',
  },
  {
    q: 'How does the custom sticker creator work?',
    a: 'Upload any image, use our built-in tools to resize, add text, adjust background, and set border radius. Then export your creation as PNG or SVG — completely free.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept all major credit and debit cards (Visa, Mastercard, Amex), UPI, and international payments via Stripe. All transactions are encrypted and secure.',
  },
  {
    q: 'Can I request a refund?',
    a: 'Digital products are non-refundable once downloaded. If you experience a technical issue with a file, contact our support team and we\'ll resolve it within 24 hours.',
  },
  {
    q: 'Do you ship physical stickers?',
    a: 'Currently we offer digital downloads only. Physical sticker printing integration is coming soon in a future update.',
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <main>
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-b from-yellow-50 to-white py-14">
          <div className="container-custom text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-black mb-3">Frequently Asked Questions</h1>
            <p className="text-brand-muted text-lg">Everything you need to know about StickVerse</p>
          </div>
        </div>

        <div className="container-custom py-12 max-w-2xl mx-auto">
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div
                  onClick={() => setOpen(open === i ? null : i)}
                  className="card p-5 cursor-pointer hover:shadow-card-hover transition-shadow"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-bold">{faq.q}</p>
                    <motion.span
                      animate={{ rotate: open === i ? 45 : 0 }}
                      className="text-brand-yellow font-black text-xl flex-shrink-0"
                    >
                      +
                    </motion.span>
                  </div>
                  <AnimatePresence>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="text-brand-muted text-sm leading-relaxed mt-3 pt-3 border-t border-brand-border">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12 p-8 bg-brand-gray rounded-3xl">
            <p className="font-black text-lg mb-2">Still have questions?</p>
            <p className="text-brand-muted mb-4">Our support team responds within 24 hours.</p>
            <a href="/contact" className="btn-primary inline-block">Contact Support →</a>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
