import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const chefsData = [
  { name: 'Chef Amaka', role: 'Head Chef', rating: '5.0', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80', specialty: 'Nigerian Soups', exp: '12 years', bio: 'Amaka brings the soul of traditional Nigerian cooking to every dish, with a modern twist.' },
  { name: 'Chef Emeka', role: 'Grill Master', rating: '4.9', img: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&q=80', specialty: 'Suya & BBQ', exp: '9 years', bio: 'Emeka\'s suya is legendary. His spice blends are a closely guarded family secret.' },
  { name: 'Chef Ngozi', role: 'Pastry Chef', rating: '4.8', img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&q=80', specialty: 'Snacks & Desserts', exp: '7 years', bio: 'Ngozi crafts every snack and dessert with precision and a touch of sweetness.' },
  { name: 'Chef Bayo', role: 'Rice Specialist', rating: '4.9', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80', specialty: 'Jollof & Fried Rice', exp: '10 years', bio: 'Bayo\'s jollof rice has won hearts across Lagos. The smoky base is his signature.' },
  { name: 'Chef Chioma', role: 'Soup Expert', rating: '4.8', img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80', specialty: 'Egusi & Ofe', exp: '8 years', bio: 'Chioma\'s soups are rich, deep, and full of authentic flavor from the southeast.' },
  { name: 'Chef Tunde', role: 'Drinks & Sides', rating: '4.7', img: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=400&q=80', specialty: 'Chapman & Sides', exp: '5 years', bio: 'Tunde perfects every side dish and drink to complement the main course beautifully.' },
];

export default function Chefs({ preview = false }) {
  const displayed = preview ? chefsData.slice(0, 3) : chefsData;

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-3 uppercase tracking-wider"
              style={{ background: '#EAF3F1', color: '#6FAF9F' }}>Meet the Team</span>
            <h2 className="text-4xl md:text-5xl font-black" style={{ color: '#1E1E1E' }}>
              Our Expert <span style={{ color: '#6FAF9F' }}>Chefs</span>
            </h2>
          </div>
          {preview && (
            <Link to="/chefs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm border-2 transition-all hover:bg-[#EAF3F1] self-start md:self-auto"
              style={{ borderColor: '#6FAF9F', color: '#2F5D56' }}>
              Meet All Chefs →
            </Link>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayed.map((chef, i) => (
            <motion.div key={chef.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl overflow-hidden group"
              style={{ boxShadow: '0 4px 24px rgba(47,93,86,0.08)' }}>
              <div className="h-64 overflow-hidden relative">
                <motion.img whileHover={{ scale: 1.06 }} transition={{ duration: 0.4 }}
                  src={chef.img} alt={chef.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(47,93,86,0.7) 0%, transparent 50%)' }} />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <p className="text-white text-xs leading-relaxed max-w-xs">{chef.bio}</p>
                </div>
              </div>
              <div className="p-5 bg-white">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-black text-lg" style={{ color: '#1E1E1E' }}>{chef.name}</h3>
                    <p className="text-sm font-medium" style={{ color: '#6FAF9F' }}>{chef.role}</p>
                  </div>
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold"
                    style={{ background: '#EAF3F1', color: '#2F5D56' }}>
                    ⭐ {chef.rating}
                  </span>
                </div>
                <div className="flex gap-3 mt-3">
                  <span className="text-xs px-3 py-1 rounded-full" style={{ background: '#f8faf9', color: '#7a9e99' }}>
                    🍳 {chef.specialty}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full" style={{ background: '#f8faf9', color: '#7a9e99' }}>
                    📅 {chef.exp}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
