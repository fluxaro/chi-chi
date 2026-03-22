import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function FoodCard({ item }) {
  const { addItem, state } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = state.items.find(i => i.id === item.id);

  function handleAdd() {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  const stars = Math.round(item.rating);

  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 12px 32px rgba(47,93,86,0.13)' }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl overflow-hidden flex flex-col"
      style={{ boxShadow: '0 2px 12px rgba(47,93,86,0.08)', width: '100%' }}
    >
      {/* ── Image — fixed height, never stretches ── */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ height: '180px' }}>
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80'; }}
        />
        {/* add button top-right */}
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={handleAdd}
          aria-label={`Add ${item.name} to cart`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-lg shadow-md transition-all"
          style={{ background: added ? '#2F5D56' : '#6FAF9F' }}
        >
          {added ? '✓' : '+'}
        </motion.button>
      </div>

      {/* ── Body — fixed height so all cards are identical ── */}
      <div className="px-4 pt-3 pb-4 flex flex-col" style={{ height: '130px' }}>
        {/* name — 1 line */}
        <h3
          className="font-bold text-sm leading-snug mb-1 truncate"
          style={{ color: '#1a2e2b' }}
        >
          {item.name}
        </h3>

        {/* desc — 1 line */}
        <p
          className="text-xs mb-2 truncate"
          style={{ color: '#7a9e99' }}
        >
          {item.desc}
        </p>

        {/* stars */}
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} className="w-3 h-3" viewBox="0 0 20 20"
              fill={i < stars ? '#f59e0b' : '#e5e7eb'}>
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs font-semibold ml-0.5" style={{ color: '#7a9e99' }}>({item.rating})</span>
          {inCart && (
            <span className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded-md" style={{ background: '#EAF3F1', color: '#6FAF9F' }}>
              {inCart.qty}×
            </span>
          )}
        </div>

        {/* price + button — always at bottom */}
        <div className="flex items-center justify-between mt-auto">
          <span className="font-black text-base" style={{ color: '#2F5D56' }}>
            ₦{item.price.toLocaleString()}
          </span>
          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={handleAdd}
            className="px-4 py-1.5 rounded-lg text-white text-xs font-bold transition-all"
            style={{ background: added ? '#2F5D56' : '#6FAF9F', minWidth: '76px', textAlign: 'center' }}
          >
            {added ? '✓ Added' : 'See Menu'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
