import { motion } from 'framer-motion';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';

const timeline = [
  { year: '2018', title: 'Founded', desc: 'Chi Chi Enterprises started as a small home kitchen in Lagos.' },
  { year: '2019', title: 'First Restaurant', desc: 'Opened our first physical location in Victoria Island.' },
  { year: '2021', title: 'Delivery Launch', desc: 'Launched WhatsApp ordering and delivery across Lagos.' },
  { year: '2023', title: '500+ Orders', desc: 'Crossed 500 monthly orders and expanded our chef team.' },
  { year: '2025', title: 'Premium Brand', desc: 'Recognized as one of Lagos\'s top premium food brands.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="pt-16 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>Our Story</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-5 leading-tight">
              Passion on<br />Every <span style={{ color: '#6FAF9F' }}>Plate</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)' }}>
              Chi Chi Enterprises was born from a simple belief: that authentic Nigerian food, made with love and the finest ingredients, deserves to be celebrated. We bring the warmth of home cooking to your door.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=85"
              alt="Our kitchen" className="w-full h-72 object-cover" />
          </motion.div>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: '🎯', title: 'Our Mission', desc: 'To serve authentic Nigerian cuisine that connects people to culture, family, and the joy of great food.' },
            { icon: '👁️', title: 'Our Vision', desc: 'To become Nigeria\'s most loved premium food brand, known for quality, consistency, and heart.' },
            { icon: '💎', title: 'Our Values', desc: 'Freshness, authenticity, speed, and a genuine love for food guide everything we do.' },
          ].map((item, i) => (
            <motion.div key={item.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl text-center"
              style={{ background: '#f8faf9', boxShadow: '0 4px 24px rgba(47,93,86,0.06)' }}>
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-black text-xl mb-3" style={{ color: '#1E1E1E' }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#7a9e99' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6" style={{ background: '#f8faf9' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-3 uppercase tracking-wider"
              style={{ background: '#EAF3F1', color: '#6FAF9F' }}>Our Journey</span>
            <h2 className="text-4xl font-black" style={{ color: '#1E1E1E' }}>How We Got Here</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5" style={{ background: '#EAF3F1' }}></div>
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div key={item.year}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-sm text-white flex-shrink-0 z-10"
                    style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>
                    {item.year}
                  </div>
                  <div className="pt-3">
                    <h3 className="font-black text-lg" style={{ color: '#1E1E1E' }}>{item.title}</h3>
                    <p className="text-sm mt-1" style={{ color: '#7a9e99' }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Features />
      <Testimonials />
    </>
  );
}
