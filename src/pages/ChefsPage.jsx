import { motion } from 'framer-motion';
import Chefs from '../components/Chefs';

export default function ChefsPage() {
  return (
    <>
      <div className="pt-16" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>The Team</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
              Meet Our <span style={{ color: '#6FAF9F' }}>Chefs</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              The talented culinary artists behind every dish at Chi Chi Enterprises.
            </p>
          </motion.div>
        </div>
      </div>
      <Chefs />

      {/* Join the team CTA */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-5xl mb-4">👨‍🍳</div>
            <h2 className="text-3xl font-black mb-3" style={{ color: '#1E1E1E' }}>Want to Join Our Team?</h2>
            <p className="text-base mb-8" style={{ color: '#7a9e99' }}>
              We're always looking for passionate chefs who love Nigerian cuisine. Send us your portfolio.
            </p>
            <a href="mailto:israelloko65@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-bold shadow-lg transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>
              Apply Now →
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
