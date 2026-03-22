import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import FoodCard from './FoodCard';
import { menuItems, categories } from '../data/menuData';

/* ── Homepage preview: horizontal scroll carousel ── */
function MenuCarousel() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div className="text-center w-full">
            <h2 className="text-3xl md:text-4xl font-black" style={{ color: '#1a2e2b' }}>
              Top Choice On The Menu
            </h2>
            <p className="mt-2 text-sm" style={{ color: '#7a9e99' }}>
              Our most loved dishes, freshly made every day
            </p>
          </div>
        </motion.div>

        {/* Scrollable row */}
        <div
          className="flex gap-5 overflow-x-auto pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {menuItems.slice(0, 12).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              style={{ minWidth: '200px', maxWidth: '200px' }}
            >
              <FoodCard item={item} />
            </motion.div>
          ))}
        </div>

        {/* nav hint + CTA */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-white font-bold text-sm shadow-md transition-all hover:scale-105"
            style={{ background: '#2F5D56' }}
          >
            View Full Menu →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Full menu page: filterable grid ── */
function MenuGrid() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? menuItems : menuItems.filter(i => i.category === active);

  return (
    <section className="py-16 px-6" style={{ background: '#f8faf9' }}>
      <div className="max-w-7xl mx-auto">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: active === cat ? '#2F5D56' : '#fff',
                color: active === cat ? '#fff' : '#2F5D56',
                boxShadow: active === cat
                  ? '0 4px 14px rgba(47,93,86,0.28)'
                  : '0 1px 4px rgba(0,0,0,0.07)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid — 4 cols desktop, uniform cards */}
        <motion.div
          layout
          className="grid gap-5"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}
        >
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.025 }}
            >
              <FoodCard item={item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function Menu({ preview = false }) {
  return preview ? <MenuCarousel /> : <MenuGrid />;
}
