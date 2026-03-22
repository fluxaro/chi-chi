import { motion } from 'framer-motion';
import Menu from '../components/Menu';

export default function MenuPage() {
  return (
    <>
      <div className="pt-16" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>Full Menu</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">Our <span style={{ color: '#6FAF9F' }}>Dishes</span></h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Browse our full selection of authentic Nigerian cuisine, crafted fresh daily.
            </p>
          </motion.div>
        </div>
      </div>
      <Menu />
    </>
  );
}
