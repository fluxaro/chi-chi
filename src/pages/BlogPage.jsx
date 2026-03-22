import { motion } from 'framer-motion';
import Blog from '../components/Blog';

export default function BlogPage() {
  return (
    <>
      <div className="pt-16" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>Blog</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
              Food <span style={{ color: '#6FAF9F' }}>Stories</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Recipes, culture, and everything Nigerian food.
            </p>
          </motion.div>
        </div>
      </div>
      <Blog />
    </>
  );
}
