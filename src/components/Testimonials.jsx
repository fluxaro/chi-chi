import { motion } from 'framer-motion';

const reviews = [
  { name: 'Adaeze O.', location: 'Victoria Island', text: 'The jollof rice is absolutely divine! Tastes just like mama used to make. Fast delivery too!', rating: 5, avatar: 'AO', color: '#6FAF9F' },
  { name: 'Chukwudi M.', location: 'Lekki', text: 'Best suya in town, no cap. Chi Chi never disappoints. I order every single weekend.', rating: 5, avatar: 'CM', color: '#2F5D56' },
  { name: 'Fatima B.', location: 'Ikeja', text: 'Ordered pounded yam and egusi — arrived hot and fresh. Will definitely reorder!', rating: 5, avatar: 'FB', color: '#4a8a7e' },
  { name: 'Tunde A.', location: 'Surulere', text: 'The WhatsApp ordering is so convenient. Got my food in 25 minutes. Impressive!', rating: 5, avatar: 'TA', color: '#6FAF9F' },
  { name: 'Blessing E.', location: 'Ajah', text: 'Chi Chi\'s pepper soup cured my cold overnight. Absolutely incredible flavors!', rating: 5, avatar: 'BE', color: '#2F5D56' },
  { name: 'Kemi S.', location: 'Yaba', text: 'I\'ve tried many food delivery services. Chi Chi is on another level. Premium quality!', rating: 5, avatar: 'KS', color: '#4a8a7e' },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-3 uppercase tracking-wider"
            style={{ background: '#EAF3F1', color: '#6FAF9F' }}>Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-black" style={{ color: '#1E1E1E' }}>
            What Our <span style={{ color: '#6FAF9F' }}>Customers</span> Say
          </h2>
          <p className="mt-3 text-base" style={{ color: '#7a9e99' }}>Real reviews from real food lovers</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={r.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-3xl relative"
              style={{ background: '#f8faf9', boxShadow: '0 2px 16px rgba(47,93,86,0.06)' }}>
              {/* Quote mark */}
              <div className="text-5xl font-black leading-none mb-3 opacity-20" style={{ color: '#6FAF9F' }}>"</div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: '#4a6b66' }}>"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                  style={{ background: r.color }}>
                  {r.avatar}
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: '#1E1E1E' }}>{r.name}</div>
                  <div className="text-xs" style={{ color: '#7a9e99' }}>{r.location}</div>
                </div>
                <div className="ml-auto text-xs font-bold" style={{ color: '#f59e0b' }}>
                  {'★'.repeat(r.rating)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
