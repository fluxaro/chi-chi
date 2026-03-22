import { motion } from 'framer-motion';

const features = [
  { icon: '⚡', title: '20–30 Min Delivery', desc: 'Hot food at your door, fast and reliable every time.' },
  { icon: '🌿', title: 'Fresh Ingredients', desc: 'We source only the freshest local produce daily.' },
  { icon: '👨‍🍳', title: 'Expert Chefs', desc: 'Trained culinary professionals with years of experience.' },
  { icon: '💳', title: 'Easy Payment', desc: 'Pay on delivery or bank transfer — your choice.' },
];

export default function Features() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
            style={{ background: '#EAF3F1', color: '#6FAF9F' }}>Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-black mb-5 leading-tight" style={{ color: '#1E1E1E' }}>
            We Deliver More<br />Than Just <span style={{ color: '#6FAF9F' }}>Food</span>
          </h2>
          <p className="mb-10 text-base leading-relaxed" style={{ color: '#7a9e99' }}>
            At Chi Chi Enterprises, every meal is crafted with care. We promise quality, speed, and a taste that keeps you coming back.
          </p>
          <ul className="space-y-5">
            {features.map((f, i) => (
              <motion.li key={f.title}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-2xl transition-all hover:shadow-md"
                style={{ background: '#f8faf9' }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: '#EAF3F1' }}>
                  {f.icon}
                </div>
                <div>
                  <div className="font-bold text-base" style={{ color: '#1E1E1E' }}>{f.title}</div>
                  <div className="text-sm mt-0.5" style={{ color: '#7a9e99' }}>{f.desc}</div>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
          <div className="rounded-3xl overflow-hidden" style={{ boxShadow: '0 24px 64px rgba(47,93,86,0.18)' }}>
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=85"
              alt="Restaurant kitchen" className="w-full h-96 object-cover" />
          </div>
          <motion.div whileHover={{ scale: 1.05 }}
            className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-5 shadow-2xl">
            <div className="text-3xl font-black" style={{ color: '#6FAF9F' }}>4.9★</div>
            <div className="text-xs font-medium mt-0.5" style={{ color: '#2F5D56' }}>Average Rating</div>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }}
            className="absolute -top-5 -right-5 bg-white rounded-2xl p-5 shadow-2xl">
            <div className="text-3xl font-black" style={{ color: '#6FAF9F' }}>500+</div>
            <div className="text-xs font-medium mt-0.5" style={{ color: '#2F5D56' }}>Orders Delivered</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
