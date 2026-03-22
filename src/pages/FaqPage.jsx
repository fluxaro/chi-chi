import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const faqs = [
  { q: 'How do I place an order?', a: 'Browse our menu, add items to your cart, then click "Order on WhatsApp". Your order details will be sent directly to us via WhatsApp and we\'ll confirm within minutes.' },
  { q: 'What areas do you deliver to?', a: 'We currently deliver across Lagos — including Victoria Island, Lekki, Ikeja, Surulere, Yaba, Ajah, and surrounding areas. Contact us to confirm your location.' },
  { q: 'How long does delivery take?', a: 'Our average delivery time is 20–30 minutes depending on your location and order volume. We always aim to get your food to you hot and fresh.' },
  { q: 'What payment methods do you accept?', a: 'We accept cash on delivery and bank transfer. You can select your preferred payment method in the cart before placing your order.' },
  { q: 'Can I customize my order?', a: 'Absolutely! Add a note in your cart with any special requests — extra spice, no onions, extra sauce, etc. We\'ll do our best to accommodate.' },
  { q: 'Do you have a minimum order amount?', a: 'There\'s no minimum order amount. However, orders above ₦3,000 qualify for free delivery within our standard delivery zones.' },
  { q: 'What if my order is wrong or missing items?', a: 'Contact us immediately via WhatsApp and we\'ll resolve it right away. Customer satisfaction is our top priority.' },
  { q: 'Do you cater for events?', a: 'Yes! We offer catering services for birthdays, corporate events, weddings, and more. Reach out via our Contact page for a custom quote.' },
  { q: 'Can I make a reservation for dine-in?', a: 'Yes, use our Reservation page to book a table. We\'ll confirm your booking via WhatsApp within the hour.' },
  { q: 'Do you have vegetarian options?', a: 'Yes! Several of our dishes are vegetarian-friendly including Moi Moi, Jollof Rice, Fried Rice, and various soups. Look for the category filters on our menu.' },
];

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.05 }}
      className="rounded-2xl overflow-hidden" style={{ background: '#f8faf9' }}>
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors hover:bg-[#EAF3F1]">
        <span className="font-bold text-sm pr-4" style={{ color: '#1E1E1E' }}>{item.q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}
          className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
          style={{ background: open ? '#2F5D56' : '#6FAF9F' }}>+</motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}
            className="overflow-hidden">
            <p className="px-6 pb-5 text-sm leading-relaxed" style={{ color: '#7a9e99' }}>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqPage() {
  return (
    <>
      <div className="pt-16" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>FAQ</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
              Frequently Asked <span style={{ color: '#6FAF9F' }}>Questions</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Everything you need to know about Chi Chi Enterprises.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-3">
            {faqs.map((item, i) => <FAQItem key={i} item={item} index={i} />)}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 p-8 rounded-3xl text-center"
            style={{ background: 'linear-gradient(135deg, #EAF3F1, #d4ece7)' }}>
            <div className="text-4xl mb-3">💬</div>
            <h3 className="text-xl font-black mb-2" style={{ color: '#2F5D56' }}>Still have questions?</h3>
            <p className="text-sm mb-6" style={{ color: '#7a9e99' }}>We're always happy to help. Reach out directly.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/contact"
                className="px-6 py-3 rounded-2xl font-bold text-sm text-white transition-all hover:scale-105"
                style={{ background: '#2F5D56' }}>Contact Us</Link>
              <a href="https://wa.me/2347074165672" target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 rounded-2xl font-bold text-sm text-white transition-all hover:scale-105"
                style={{ background: '#25D366' }}>WhatsApp Us</a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
