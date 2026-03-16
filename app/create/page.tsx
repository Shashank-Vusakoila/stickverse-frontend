'use client';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import toast from 'react-hot-toast';

export default function CreatePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [textColor, setTextColor] = useState('#1A1A1A');
  const [fontSize, setFontSize] = useState(32);
  const [scale, setScale] = useState(100);
  const [borderRadius, setBorderRadius] = useState(0);
  const [bg, setBg] = useState('transparent');
  const fileRef = useRef<HTMLInputElement>(null);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, 500, 500);

    // Background
    if (bg !== 'transparent') {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 500, 500);
    }

    // Image
    if (image) {
      const img = new Image();
      img.onload = () => {
        const s = scale / 100;
        const w = img.width * s;
        const h = img.height * s;
        const x = (500 - w) / 2;
        const y = (500 - h) / 2;
        ctx.save();
        if (borderRadius > 0) {
          ctx.beginPath();
          ctx.roundRect(x, y, w, h, borderRadius);
          ctx.clip();
        }
        ctx.drawImage(img, x, y, w, h);
        ctx.restore();
        // Text on top
        if (text) {
          ctx.fillStyle = textColor;
          ctx.font = `bold ${fontSize}px Plus Jakarta Sans, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(text, 250, 470);
        }
      };
      img.src = image;
    } else if (text) {
      ctx.fillStyle = textColor;
      ctx.font = `bold ${fontSize}px Plus Jakarta Sans, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(text, 250, 250);
    }
  };

  useEffect(() => { drawCanvas(); }, [image, text, textColor, fontSize, scale, borderRadius, bg]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('File too large (max 5MB)'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => setImage(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const exportPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'stickverse-sticker.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    toast.success('Sticker exported as PNG! 🎉');
  };

  const exportSVG = () => {
    if (!image && !text) { toast.error('Add an image or text first'); return; }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">
      ${bg !== 'transparent' ? `<rect width="500" height="500" fill="${bg}"/>` : ''}
      ${image ? `<image href="${image}" x="${(500 - 500 * scale/100)/2}" y="${(500 - 500 * scale/100)/2}" width="${500 * scale/100}" height="${500 * scale/100}"/>` : ''}
      ${text ? `<text x="250" y="470" text-anchor="middle" font-size="${fontSize}" fill="${textColor}" font-weight="bold">${text}</text>` : ''}
    </svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const link = document.createElement('a');
    link.download = 'stickverse-sticker.svg';
    link.href = URL.createObjectURL(blob);
    link.click();
    toast.success('Sticker exported as SVG! 🎉');
  };

  return (
    <main>
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-b from-yellow-50 to-white py-14">
          <div className="container-custom text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-black mb-3">
              🎨 Custom Sticker Creator
            </motion.h1>
            <p className="text-brand-muted text-lg">Upload, customize, and export your sticker</p>
          </div>
        </div>

        <div className="container-custom py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Controls */}
            <div className="space-y-6">
              {/* Upload */}
              <div className="card p-6">
                <h3 className="font-black text-lg mb-4">1. Upload Image</h3>
                <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                <button onClick={() => fileRef.current?.click()} className="btn-secondary w-full py-6 border-dashed text-center">
                  {image ? '✅ Image uploaded — click to change' : '📁 Click to upload image (PNG, JPG, SVG)'}
                </button>
              </div>

              {/* Text */}
              <div className="card p-6">
                <h3 className="font-black text-lg mb-4">2. Add Text</h3>
                <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Your sticker text..." className="input mb-4" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold block mb-2">Text Color</label>
                    <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-full h-10 rounded-xl cursor-pointer border border-brand-border" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold block mb-2">Font Size: {fontSize}px</label>
                    <input type="range" min="12" max="80" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full" />
                  </div>
                </div>
              </div>

              {/* Adjustments */}
              <div className="card p-6">
                <h3 className="font-black text-lg mb-4">3. Adjust</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold block mb-2">Scale: {scale}%</label>
                    <input type="range" min="10" max="150" value={scale} onChange={(e) => setScale(Number(e.target.value))} className="w-full" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold block mb-2">Border Radius: {borderRadius}px</label>
                    <input type="range" min="0" max="250" value={borderRadius} onChange={(e) => setBorderRadius(Number(e.target.value))} className="w-full" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold block mb-2">Background</label>
                    <div className="flex gap-2">
                      {['transparent', '#FFFFFF', '#F5B800', '#1A1A1A', '#EF4444', '#3B82F6'].map((c) => (
                        <button key={c} onClick={() => setBg(c)}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${bg === c ? 'border-brand-dark scale-110' : 'border-transparent'}`}
                          style={{ background: c === 'transparent' ? 'repeating-conic-gradient(#ccc 0% 25%, white 0% 50%) 0 0 / 12px 12px' : c }}
                        />
                      ))}
                      <input type="color" onChange={(e) => setBg(e.target.value)} className="w-8 h-8 rounded-full cursor-pointer border border-brand-border" title="Custom color" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Export */}
              <div className="card p-6">
                <h3 className="font-black text-lg mb-4">4. Export</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={exportPNG} className="btn-primary text-center">📥 Download PNG</button>
                  <button onClick={exportSVG} className="btn-secondary text-center">📥 Download SVG</button>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="sticky top-24">
              <div className="card p-6">
                <h3 className="font-black text-lg mb-4">Preview</h3>
                <div className="bg-brand-gray rounded-2xl flex items-center justify-center p-6"
                  style={{ backgroundImage: 'repeating-conic-gradient(#e5e5ea 0% 25%, white 0% 50%)', backgroundSize: '20px 20px' }}>
                  <canvas
                    ref={canvasRef}
                    width={500}
                    height={500}
                    className="w-full max-w-sm rounded-xl shadow-card"
                  />
                </div>
                {!image && !text && (
                  <p className="text-center text-brand-muted text-sm mt-4">Upload an image or add text to preview your sticker</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
