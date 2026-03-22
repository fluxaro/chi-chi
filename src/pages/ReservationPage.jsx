import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ReservationPage() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: '2', occasion: '', notes: '' });
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const msg = `Hello Chi Chi Enterprises,\n\nI'd like to make a reservation:\n\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.guests}\nOccasion: ${form.occasion || 'N/A'}\nNotes: ${form.notes || 'None'}`;
    window.open(`https://wa.me/2347074165672?text=${encodeURIComponent(msg)}`, '_blank');
    setDone(true);
  }

  return (
    <>
      <div className="pt-16" style={{ background: 'linear-gradient(135deg, #2F5D56 0%, #1a3d38 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
              style={{ background: 'rgba(111,175,159,0.25)', color: '#6FAF9F' }}>Book a Table</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
              Make a <span style={{ color: '#6FAF9F' }}>Reservation</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Reserve your table for a premium dine-in experience at Chi Chi Enterprises.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          {done ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="text-center p-12 rounded-3xl" style={{ background: '#f8faf9' }}>
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-black mb-3" style={{ color: '#2F5D56' }}>Reservation Sent!</h2>
              <p className="text-sm mb-8" style={{ color: '#7a9e99' }}>We'll confirm your table via WhatsApp shortly.</p>
              <button onClick={() => setDone(false)}
                className="px-8 py-3 rounded-2xl text-white font-bold" style={{ background: '#6FAF9F' }}>
                Make Another
              </button>
            </motion.div>
          ) : (
            <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="space-y-5 p-8 rounded-3xl" style={{ background: '#f8faf9', boxShadow: '0 8px 40px rgba(47,93,86,0.08)' }}>
              <h2 className="text-2xl font-black mb-6" style={{ color: '#1E1E1E' }}>Reservation Details</h2>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', span: 2 },
                  { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '08012345678', span: 2 },
                  { key: 'date', label: 'Date', type: 'date', span: 1 },
                  { key: 'time', label: 'Time', type: 'time', span: 1 },
                ].map(f => (
                  <div key={f.key} className={f.span === 2 ? 'col-span-2' : ''}>
                    <label className="block text-xs font-bold mb-1.5 uppercase tracking-wider" style={{ color: '#2F5D56' }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} required
                      value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border-2 text-sm outline-none transition-all focus:border-[#6FAF9F] bg-white"
                      style={{ borderColor: '#EAF3F1', color: '#1E1E1E' }} />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5 uppercase tracking-wider" style={{ color: '#2F5D56' }}>Number of Guests</label>
                <div className="flex gap-2 flex-wrap">
                  {['1', '2', '3', '4', '5', '6', '7', '8+'].map(n => (
                    <button type="button" key={n} onClick={() => setForm({ ...form, guests: n })}
                      className="w-12 h-12 rounded-xl text-sm font-bold transition-all"
                      style={{
                        background: form.guests === n ? '#2F5D56' : '#fff',
                        color: form.guests === n ? '#fff' : '#2F5D56',
                        border: `2px solid ${form.guests === n ? '#2F5D56' : '#EAF3F1'}`,
                      }}>{n}</button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5 uppercase tracking-wider" style={{ color: '#2F5D56' }}>Occasion (Optional)</label>
                <select value={form.occasion} onChange={e => setForm({ ...form, occasion: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border-2 text-sm outline-none bg-white"
                  style={{ borderColor: '#EAF3F1', color: '#1E1E1E' }}>
                  <option value="">Select occasion</option>
                  {['Birthday', 'Anniversary', 'Business Dinner', 'Date Night', 'Family Gathering', 'Other'].map(o => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5 uppercase tracking-wider" style={{ color: '#2F5D56' }}>Special Requests</label>
                <textarea placeholder="Any dietary requirements or special requests..." rows={3}
                  value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border-2 text-sm outline-none resize-none bg-white"
                  style={{ borderColor: '#EAF3F1', color: '#1E1E1E' }} />
              </div>

              <button type="submit"
                className="w-full py-4 rounded-2xl text-white font-bold text-base shadow-lg transition-all hover:scale-[1.02]"
                style={{ background: 'linear-gradient(135deg, #6FAF9F, #2F5D56)' }}>
                Confirm via WhatsApp →
              </button>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}
