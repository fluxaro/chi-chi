import OrderTracking from '../components/OrderTracking';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function TrackOrderPage() {
  const { orderStatus, orderHistory } = useCart();

  return (
    <>
      <div className="pt-16" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>Live Tracking</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
              Track Your <span style={{ color: '#6FAF9F' }}>Order</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Follow your order from kitchen to your door in real time.
            </p>
          </motion.div>
        </div>
      </div>

      {!orderStatus && orderHistory.length === 0 ? (
        <section className="py-24 px-6 bg-white">
          <div className="max-w-md mx-auto text-center">
            <div className="text-7xl mb-6">📦</div>
            <h2 className="text-2xl font-black mb-3" style={{ color: '#1E1E1E' }}>No Active Orders</h2>
            <p className="text-sm mb-8" style={{ color: '#7a9e99' }}>
              You haven't placed any orders yet. Browse our menu and place your first order!
            </p>
            <Link to="/menu"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-bold shadow-lg transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>
              Browse Menu →
            </Link>
          </div>
        </section>
      ) : (
        <OrderTracking />
      )}
    </>
  );
}
