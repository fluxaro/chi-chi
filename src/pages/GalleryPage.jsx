import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  { id: 1, src: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80', label: 'Jollof Rice', cat: 'Food' },
  { id: 2, src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80', label: 'Suya Platter', cat: 'Food' },
  { id: 3, src: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c7?w=600&q=80', label: 'Grilled Chicken', cat: 'Food' },
  { id: 4, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80', label: 'Our Kitchen', cat: 'Kitchen' },
  { id: 5, src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80', label: 'Pounded Yam', cat: 'Food' },
  { id: 6, src: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80', label: 'Pepper Soup', cat: 'Food' },
  { id: 7, src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80', label: 'Chef Amaka', cat: 'Team' },
  { id: 8, src: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=600&q=80', label: 'Chef Emeka', cat: 'Team' },
  { id: 9, src: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80', label: 'Fried Rice', cat: 'Food' },
  { id: 10, src: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80', label: 'Plantain & Egg', cat: 'Food' },
  { id: 11, src: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600&q=80', label: 'Ofada Rice', cat: 'Food' },
  { id: 12, src: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80', label: 'Chapman Drink', cat: 'Drinks' },
];

const cats = ['All', 'Food', 'Kitchen', 'Team', 'Drinks'];

export default function GalleryPage() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const filtered = active === 'All' ? images : images.filter(i => i.cat === active);

  return (
    <>
      <div className="pt-16" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>Gallery</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
              Our <span style={{ color: '#6FAF9F' }}>Gallery</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              A visual feast — our food, our kitchen, our team.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 px-6" style={{ background: '#f8faf9' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {cats.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className="px-5 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: active === cat ? '#2F5D56' : '#fff',
                  color: active === cat ? '#fff' : '#2F5D56',
                  boxShadow: active === cat ? '0 4px 12px rgba(47,93,86,0.25)' : '0 1px 4px rgba(0,0,0,0.06)',
                }}>
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img, i) => (
              <motion.div key={img.id} layout
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => setLightbox(img)}
                className="relative rounded-2xl overflow-hidden cursor-pointer group aspect-square"
                style={{ boxShadow: '0 4px 16px rgba(47,93,86,0.1)' }}>
                <img src={img.src} alt={img.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3"
                  style={{ background: 'linear-gradient(to top, rgba(47,93,86,0.8) 0%, transparent 60%)' }}>
                  <span className="text-white text-sm font-bold">{img.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.9)' }}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden">
              <img src={lightbox.src.replace('w=600', 'w=900')} alt={lightbox.label} className="w-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 p-5"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}>
                <span className="text-white font-bold text-lg">{lightbox.label}</span>
              </div>
              <button onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                style={{ background: 'rgba(0,0,0,0.5)' }}>✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
