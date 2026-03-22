import { Link } from 'react-router-dom';

const WA_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function Footer() {
  const phone = '2347074165672';

  return (
    <footer style={{ background: '#0f2e29', color: '#EAF3F1' }}>
      {/* Top CTA band */}
      <div style={{ background: '#6FAF9F' }} className="py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-black text-white">Ready to order?</h3>
            <p className="text-white/80 text-sm mt-1">Fresh food, fast delivery. Order now via WhatsApp.</p>
          </div>
          <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl font-bold text-sm transition-all hover:scale-105 shadow-xl"
            style={{ background: '#fff', color: '#2F5D56' }}>
            {WA_ICON} Order on WhatsApp
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm"
              style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>CC</div>
            <div>
              <div className="font-black text-white text-base leading-none">Chi Chi</div>
              <div className="text-xs leading-none" style={{ color: '#6FAF9F' }}>Enterprises</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(234,243,241,0.6)' }}>
            Premium Nigerian cuisine made with love. Quality, taste, and speed — always.
          </p>
          <div className="flex gap-3">
            {[
              { label: 'Facebook', icon: 'f' },
              { label: 'Instagram', icon: '▣' },
              { label: 'Twitter', icon: '𝕏' },
            ].map(s => (
              <a key={s.label} href="#" aria-label={s.label}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all hover:scale-110 hover:bg-[#6FAF9F]"
                style={{ background: 'rgba(111,175,159,0.15)', color: '#6FAF9F', border: '1px solid rgba(111,175,159,0.2)' }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Explore</h4>
          <ul className="space-y-3 text-sm">
            {[['Home', '/'], ['Menu', '/menu'], ['About Us', '/about'], ['Our Chefs', '/chefs'], ['Gallery', '/gallery']].map(([l, to]) => (
              <li key={l}>
                <Link to={to} className="transition-colors hover:text-[#6FAF9F]" style={{ color: 'rgba(234,243,241,0.6)' }}>{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">More</h4>
          <ul className="space-y-3 text-sm">
            {[['Blog', '/blog'], ['Reservation', '/reservation'], ['Track Order', '/track-order'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([l, to]) => (
              <li key={l}>
                <Link to={to} className="transition-colors hover:text-[#6FAF9F]" style={{ color: 'rgba(234,243,241,0.6)' }}>{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="mt-0.5">📧</span>
              <a href="mailto:israelloko65@gmail.com" className="hover:text-[#6FAF9F] transition-colors break-all" style={{ color: 'rgba(234,243,241,0.6)' }}>
                israelloko65@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span>📞</span>
              <a href="tel:07074165672" className="hover:text-[#6FAF9F] transition-colors" style={{ color: 'rgba(234,243,241,0.6)' }}>
                07074165672
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span>📍</span>
              <span style={{ color: 'rgba(234,243,241,0.6)' }}>Lagos, Nigeria</span>
            </li>
            <li className="flex items-center gap-3">
              <span>🕐</span>
              <span style={{ color: 'rgba(234,243,241,0.6)' }}>Mon–Sun: 8am – 10pm</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
        style={{ borderColor: 'rgba(111,175,159,0.1)', color: 'rgba(234,243,241,0.4)' }}>
        <span>© {new Date().getFullYear()} Chi Chi Enterprises. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-[#6FAF9F] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#6FAF9F] transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
