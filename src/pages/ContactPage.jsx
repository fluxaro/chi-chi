import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const msg = `Hello Chi Chi Enterprises,\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`;
    window.open(`https://wa.me/2347074165672?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
  }

  return (
    <>
      <div className="pt-16" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>Get in Touch</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
              Contact <span style={{ color: '#6FAF9F' }}>Us</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              We'd love to hear from you. Reach out for orders, feedback, or partnerships.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-black mb-8" style={{ color: '#1E1E1E' }}>Let's Talk</h2>
            <div className="space-y-6">
              {[
                { icon: '📧', label: 'Email', value: 'israelloko65@gmail.com', href: 'mailto:israelloko65@gmail.com' },
                { icon: '📞', label: 'Phone', value: '07074165672', href: 'tel:07074165672' },
                { icon: '💬', label: 'WhatsApp', value: '+234 707 416 5672', href: 'https://wa.me/2347074165672' },
                { icon: '📍', label: 'Location', value: 'Lagos, Nigeria', href: null },
                { icon: '🕐', label: 'Hours', value: 'Mon–Sun: 8am – 10pm', href: null },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-2xl" style={{ background: '#f8faf9' }}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: '#EAF3F1' }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: '#6FAF9F' }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="font-semibold text-sm hover:text-[#6FAF9F] transition-colors" style={{ color: '#1E1E1E' }}>
                        {item.value}
                      </a>
                    ) : (
                      <span className="font-semibold text-sm" style={{ color: '#1E1E1E' }}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 p-8 rounded-3xl" style={{ background: '#f8faf9' }}>
                <div className="text-6xl">✅</div>
                <h3 className="text-2xl font-black" style={{ color: '#2F5D56' }}>Message Sent!</h3>
                <p className="text-sm" style={{ color: '#7a9e99' }}>We'll get back to you shortly via WhatsApp.</p>
                <button onClick={() => setSent(false)}
                  className="px-6 py-3 rounded-2xl text-white font-bold text-sm"
                  style={{ background: '#6FAF9F' }}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-3xl font-black mb-8" style={{ color: '#1E1E1E' }}>Send a Message</h2>
                {[
                  { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
                  { key: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                  { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '08012345678' },
                ].map(field => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold mb-1.5 uppercase tracking-wider" style={{ color: '#2F5D56' }}>{field.label}</label>
                    <input type={field.type} placeholder={field.placeholder} required
                      value={form[field.key]}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border-2 text-sm outline-none transition-all focus:border-[#6FAF9F]"
                      style={{ borderColor: '#EAF3F1', color: '#1E1E1E', background: '#f8faf9' }} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-bold mb-1.5 uppercase tracking-wider" style={{ color: '#2F5D56' }}>Message</label>
                  <textarea placeholder="How can we help you?" required rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border-2 text-sm outline-none resize-none transition-all focus:border-[#6FAF9F]"
                    style={{ borderColor: '#EAF3F1', color: '#1E1E1E', background: '#f8faf9' }} />
                </div>
                <button type="submit"
                  className="w-full py-4 rounded-2xl text-white font-bold text-base shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
                  style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>
                  Send via WhatsApp →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
