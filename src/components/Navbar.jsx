import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'About', to: '/about' },
  { label: 'Chefs', to: '/chefs' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { state, setCartOpen } = useCart();
  const location = useLocation();
  const itemCount = state.items.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(16px)',
        boxShadow: scrolled ? '0 2px 24px rgba(47,93,86,0.10)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(111,175,159,0.15)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-0 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md transition-transform group-hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>
            CC
          </div>
          <div>
            <div className="font-black text-base leading-none" style={{ color: '#2F5D56' }}>Chi Chi</div>
            <div className="text-xs font-medium leading-none" style={{ color: '#6FAF9F' }}>Enterprises</div>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(link => {
            const active = location.pathname === link.to;
            return (
              <li key={link.to}>
                <Link to={link.to}
                  className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover:text-[#6FAF9F]"
                  style={{ color: active ? '#6FAF9F' : '#2F5D56' }}
                >
                  {link.label}
                  {active && (
                    <motion.div layoutId="nav-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: '#6FAF9F' }} />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <button onClick={() => setCartOpen(true)}
            className="relative p-2.5 rounded-xl transition-all hover:bg-[#EAF3F1]"
            aria-label="Open cart">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#2F5D56" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {itemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold"
                style={{ background: '#6FAF9F' }}>
                {itemCount}
              </motion.span>
            )}
          </button>

          {/* Reserve */}
          <Link to="/reservation"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:bg-[#EAF3F1]"
            style={{ borderColor: '#6FAF9F', color: '#2F5D56' }}>
            Reserve
          </Link>

          {/* Order CTA */}
          <Link to="/menu"
            className="hidden md:inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-bold transition-all hover:opacity-90 hover:shadow-lg shadow-md"
            style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>
            Order Now
          </Link>

          {/* Hamburger */}
          <button className="lg:hidden p-2.5 rounded-xl hover:bg-[#EAF3F1]" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <div className="w-5 space-y-1.5">
              <span className="block h-0.5 rounded transition-all duration-300" style={{ background: '#2F5D56', transform: menuOpen ? 'rotate(45deg) translate(4px,4px)' : '' }}></span>
              <span className="block h-0.5 rounded transition-all duration-300" style={{ background: '#2F5D56', opacity: menuOpen ? 0 : 1 }}></span>
              <span className="block h-0.5 rounded transition-all duration-300" style={{ background: '#2F5D56', transform: menuOpen ? 'rotate(-45deg) translate(4px,-4px)' : '' }}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t"
            style={{ background: '#fff', borderColor: 'rgba(111,175,159,0.15)' }}
          >
            <div className="px-6 py-4 space-y-1">
              {NAV_LINKS.map(link => (
                <Link key={link.to} to={link.to}
                  className="flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all"
                  style={{
                    color: location.pathname === link.to ? '#6FAF9F' : '#2F5D56',
                    background: location.pathname === link.to ? '#EAF3F1' : 'transparent',
                  }}>
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 flex gap-2">
                <Link to="/reservation" className="flex-1 py-2.5 rounded-xl text-center text-sm font-semibold border-2" style={{ borderColor: '#6FAF9F', color: '#2F5D56' }}>Reserve</Link>
                <Link to="/menu" className="flex-1 py-2.5 rounded-xl text-center text-white text-sm font-bold" style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>Order Now</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
