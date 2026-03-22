import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section
      className="pt-16 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #c8e6e0 0%, #daf0eb 50%, #eaf6f3 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full py-16 grid lg:grid-cols-2 gap-10 items-center">

        {/* ── LEFT ── */}
        <div className="relative z-10">
          {/* small label */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-sm font-semibold mb-3 tracking-wide"
            style={{ color: '#2F5D56' }}
          >
            Delicious Food
          </motion.p>

          {/* heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-black leading-tight mb-5"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', color: '#1a2e2b' }}
          >
            Crafting the Best Taste<br />with Passion
          </motion.h1>

          {/* body */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm leading-relaxed mb-8 max-w-sm"
            style={{ color: '#4a7a72' }}
          >
            We serve freshly prepared dishes made with premium ingredients, authentic recipes, and a passion for unforgettable flavor — so every bite feels special and satisfying.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            <Link
              to="/reservation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm shadow-lg transition-all hover:scale-105"
              style={{ background: '#2F5D56' }}
            >
              Find A Table
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm border-2 transition-all hover:bg-white/50"
              style={{ borderColor: '#2F5D56', color: '#2F5D56' }}
            >
              View Menu
            </Link>
          </motion.div>

          {/* stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex gap-8 mt-12"
          >
            {[['500+', 'Happy Customers'], ['70+', 'Menu Items'], ['4.9★', 'Rating'], ['20min', 'Delivery']].map(([v, l]) => (
              <div key={l}>
                <div className="text-xl font-black" style={{ color: '#1a2e2b' }}>{v}</div>
                <div className="text-xs mt-0.5" style={{ color: '#6FAF9F' }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: two overlapping food images ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="relative flex items-center justify-center"
          style={{ minHeight: '420px' }}
        >
          {/* big circle bg */}
          <div
            className="absolute rounded-full"
            style={{ width: '380px', height: '380px', background: 'rgba(111,175,159,0.18)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}
          />

          {/* image 1 — left, slightly lower */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            whileHover={{ scale: 1.04, rotate: -1 }}
            className="absolute rounded-3xl overflow-hidden shadow-2xl"
            style={{ width: '220px', height: '260px', left: '0', top: '60px', zIndex: 2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=500&q=85"
              alt="Pepper soup"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* image 2 — right, slightly higher */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.04, rotate: 1 }}
            className="absolute rounded-3xl overflow-hidden shadow-2xl"
            style={{ width: '220px', height: '260px', right: '0', top: '20px', zIndex: 3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500&q=85"
              alt="Jollof rice"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* floating badge — delivery */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.75 }}
            className="absolute flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-xl z-10"
            style={{ background: '#fff', bottom: '30px', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}
          >
            <span className="text-xl">🚀</span>
            <div>
              <div className="text-xs font-black" style={{ color: '#1a2e2b' }}>Fast Delivery</div>
              <div className="text-xs" style={{ color: '#6FAF9F' }}>20–30 minutes</div>
            </div>
          </motion.div>

          {/* floating badge — rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.85 }}
            className="absolute flex items-center gap-2 px-3 py-2 rounded-2xl shadow-xl z-10"
            style={{ background: '#2F5D56', top: '10px', left: '50%', transform: 'translateX(-50%)' }}
          >
            <span className="text-base">⭐</span>
            <div>
              <div className="text-xs font-black text-white">4.9 Rating</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.65)' }}>500+ reviews</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* wave into next section */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '56px' }}>
          <path d="M0 56V28Q360 0 720 28Q1080 56 1440 28V56Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
