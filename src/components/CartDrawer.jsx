import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useCart } from '../context/CartContext';

const COUPONS = { 'CHICHI10': 10, 'WELCOME20': 20, 'SAVE15': 15 };

export default function CartDrawer() {
  const { state, dispatch, cartOpen, setCartOpen, total, discountedTotal, sendWhatsApp, showToast } = useCart();
  const [couponInput, setCouponInput] = useState('');

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    if (COUPONS[code]) {
      dispatch({ type: 'APPLY_COUPON', coupon: code, discount: COUPONS[code] });
      showToast(`Coupon applied! ${COUPONS[code]}% off`);
    } else {
      showToast('Invalid coupon code', 'error');
    }
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(0,0,0,0.4)' }}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-50 flex flex-col shadow-2xl"
            style={{ background: '#fff' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#EAF3F1' }}>
              <h2 className="font-bold text-lg" style={{ color: '#2F5D56' }}>Your Cart</h2>
              <button onClick={() => setCartOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100" aria-label="Close cart">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#2F5D56" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {state.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 opacity-50">
                  <span className="text-5xl">🛒</span>
                  <p style={{ color: '#2F5D56' }}>Your cart is empty</p>
                </div>
              ) : (
                state.items.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center gap-3 p-3 rounded-2xl"
                    style={{ background: '#EAF3F1' }}
                  >
                    <img src={item.img} alt={item.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate" style={{ color: '#2F5D56' }}>{item.name}</div>
                      <div className="text-xs" style={{ color: '#6FAF9F' }}>₦{item.price.toLocaleString()} each</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => item.qty === 1 ? dispatch({ type: 'REMOVE', id: item.id }) : dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty - 1 })}
                        className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm transition-colors hover:bg-[#6FAF9F]/20"
                        style={{ border: '1.5px solid #6FAF9F', color: '#6FAF9F' }}
                      >−</button>
                      <span className="w-5 text-center text-sm font-semibold" style={{ color: '#2F5D56' }}>{item.qty}</span>
                      <button
                        onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty + 1 })}
                        className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm text-white transition-opacity hover:opacity-80"
                        style={{ background: '#6FAF9F' }}
                      >+</button>
                    </div>
                    <div className="text-sm font-bold ml-1 flex-shrink-0" style={{ color: '#2F5D56' }}>
                      ₦{(item.price * item.qty).toLocaleString()}
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Bottom Panel */}
            {state.items.length > 0 && (
              <div className="px-5 py-4 border-t space-y-4" style={{ borderColor: '#EAF3F1' }}>
                {/* Note */}
                <textarea
                  placeholder="Add a note (e.g. no pepper, extra sauce...)"
                  value={state.note}
                  onChange={e => dispatch({ type: 'SET_NOTE', note: e.target.value })}
                  rows={2}
                  className="w-full text-sm px-3 py-2 rounded-xl border resize-none outline-none focus:border-[#6FAF9F]"
                  style={{ borderColor: '#d4ece7', color: '#2F5D56' }}
                />

                {/* User Info */}
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Your name"
                    value={state.user.name}
                    onChange={e => dispatch({ type: 'SET_USER', user: { ...state.user, name: e.target.value } })}
                    className="text-sm px-3 py-2 rounded-xl border outline-none focus:border-[#6FAF9F]"
                    style={{ borderColor: '#d4ece7', color: '#2F5D56' }}
                  />
                  <input
                    placeholder="Your phone"
                    value={state.user.phone}
                    onChange={e => dispatch({ type: 'SET_USER', user: { ...state.user, phone: e.target.value } })}
                    className="text-sm px-3 py-2 rounded-xl border outline-none focus:border-[#6FAF9F]"
                    style={{ borderColor: '#d4ece7', color: '#2F5D56' }}
                  />
                  <input
                    placeholder="Delivery address"
                    value={state.user.address}
                    onChange={e => dispatch({ type: 'SET_USER', user: { ...state.user, address: e.target.value } })}
                    className="col-span-2 text-sm px-3 py-2 rounded-xl border outline-none focus:border-[#6FAF9F]"
                    style={{ borderColor: '#d4ece7', color: '#2F5D56' }}
                  />
                </div>

                {/* Payment */}
                <div className="flex gap-2">
                  {['Pay on Delivery', 'Bank Transfer'].map(p => (
                    <button
                      key={p}
                      onClick={() => dispatch({ type: 'SET_PAYMENT', payment: p })}
                      className="flex-1 py-2 rounded-xl text-xs font-medium transition-all"
                      style={{
                        background: state.payment === p ? '#6FAF9F' : '#EAF3F1',
                        color: state.payment === p ? '#fff' : '#2F5D56',
                      }}
                    >{p}</button>
                  ))}
                </div>

                {/* Coupon */}
                <div className="flex gap-2">
                  <input
                    placeholder="Coupon code"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value)}
                    className="flex-1 text-sm px-3 py-2 rounded-xl border outline-none focus:border-[#6FAF9F]"
                    style={{ borderColor: '#d4ece7', color: '#2F5D56' }}
                  />
                  <button onClick={applyCoupon}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
                    style={{ background: '#6FAF9F' }}>
                    Apply
                  </button>
                </div>

                {/* Totals */}
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between" style={{ color: '#6b8f89' }}>
                    <span>Subtotal</span><span>₦{total.toLocaleString()}</span>
                  </div>
                  {state.discount > 0 && (
                    <div className="flex justify-between" style={{ color: '#6FAF9F' }}>
                      <span>Discount ({state.discount}%)</span>
                      <span>-₦{(total - discountedTotal).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-base pt-1 border-t" style={{ color: '#2F5D56', borderColor: '#EAF3F1' }}>
                    <span>Total</span><span>₦{discountedTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* ETA */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm" style={{ background: '#EAF3F1', color: '#2F5D56' }}>
                  <span>⏱</span> Estimated delivery: <strong>20–30 mins</strong>
                </div>

                {/* WhatsApp CTA */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={sendWhatsApp}
                  className="w-full py-3 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                  style={{ background: '#25D366' }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Order on WhatsApp
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
