import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const STEPS = ['Pending', 'Accepted', 'Preparing', 'Out for Delivery', 'Delivered'];

export default function OrderTracking() {
  const { orderStatus, setOrderStatus, orderHistory, addItem } = useCart();

  if (!orderStatus && orderHistory.length === 0) return null;

  const isRejected = orderStatus === 'Rejected';
  const currentStep = STEPS.indexOf(orderStatus);
  const progress = isRejected ? 0 : Math.max(0, Math.round((currentStep / (STEPS.length - 1)) * 100));

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-2xl mx-auto">
        {orderStatus && (
          <>
            {isRejected ? (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}
                className="rounded-3xl p-8 text-center mb-10"
                style={{ background: '#fff5f5', border: '2px solid #fecaca' }}>
                <div className="text-5xl mb-4">❌</div>
                <h3 className="font-black text-xl mb-2" style={{ color: '#dc2626' }}>Order Rejected</h3>
                <p className="text-sm mb-6" style={{ color: '#7a9e99' }}>Reason: Out of stock</p>
                <button onClick={() => setOrderStatus(null)}
                  className="px-6 py-3 rounded-2xl text-white font-bold text-sm"
                  style={{ background: '#6FAF9F' }}>Try Again</button>
              </motion.div>
            ) : (
              <div className="rounded-3xl p-8 mb-10" style={{ background: '#f8faf9', boxShadow: '0 4px 24px rgba(47,93,86,0.08)' }}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-black text-xl" style={{ color: '#1E1E1E' }}>Current Order</h3>
                  <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: '#6FAF9F' }}>
                    {orderStatus}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-xs mb-2" style={{ color: '#7a9e99' }}>
                    <span>Order placed</span><span>{progress}% complete</span>
                  </div>
                  <div className="h-2.5 rounded-full overflow-hidden" style={{ background: '#EAF3F1' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.8 }} className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, #6FAF9F, #2F5D56)' }} />
                  </div>
                </div>

                {/* Steps */}
                <div className="space-y-2 mb-8">
                  {STEPS.map((step, i) => {
                    const done = i < currentStep;
                    const active = i === currentStep;
                    return (
                      <div key={step} className="flex items-center gap-4 p-3 rounded-2xl transition-all"
                        style={{ background: active ? '#EAF3F1' : 'transparent' }}>
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0"
                          style={{
                            background: done ? '#6FAF9F' : active ? '#2F5D56' : '#EAF3F1',
                            color: done || active ? '#fff' : '#9bb8b3',
                          }}>
                          {done ? '✓' : i + 1}
                        </div>
                        <span className="font-semibold text-sm" style={{ color: active ? '#2F5D56' : done ? '#6FAF9F' : '#b0ccc8' }}>
                          {step}
                        </span>
                        {active && <span className="ml-auto text-xs px-2 py-0.5 rounded-full text-white" style={{ background: '#6FAF9F' }}>Now</span>}
                      </div>
                    );
                  })}
                </div>

                {orderStatus !== 'Delivered' && (
                  <div className="flex items-center gap-3 p-4 rounded-2xl mb-6" style={{ background: '#EAF3F1' }}>
                    <span className="text-2xl">🚗</span>
                    <div>
                      <div className="font-bold text-sm" style={{ color: '#2F5D56' }}>
                        {orderStatus === 'Out for Delivery' ? '🎉 Driver is near!' : 'Estimated Arrival'}
                      </div>
                      <div className="text-xs" style={{ color: '#6FAF9F' }}>20–30 minutes</div>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 flex-wrap">
                  {currentStep < STEPS.length - 1 && (
                    <button onClick={() => setOrderStatus(STEPS[currentStep + 1])}
                      className="px-4 py-2 rounded-xl text-white text-xs font-bold"
                      style={{ background: '#6FAF9F' }}>Simulate Next →</button>
                  )}
                  <button onClick={() => setOrderStatus('Rejected')}
                    className="px-4 py-2 rounded-xl text-xs font-bold"
                    style={{ background: '#fff5f5', color: '#dc2626' }}>Simulate Rejection</button>
                  <button onClick={() => setOrderStatus(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold"
                    style={{ background: '#EAF3F1', color: '#2F5D56' }}>Dismiss</button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Order History */}
        {orderHistory.length > 0 && (
          <div>
            <h3 className="font-black text-xl mb-5" style={{ color: '#1E1E1E' }}>Order History</h3>
            <div className="space-y-4">
              {orderHistory.map(order => (
                <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="p-5 rounded-2xl" style={{ background: '#f8faf9', boxShadow: '0 2px 12px rgba(47,93,86,0.06)' }}>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs" style={{ color: '#7a9e99' }}>{order.date}</span>
                    <span className="font-black text-base" style={{ color: '#2F5D56' }}>₦{order.total.toLocaleString()}</span>
                  </div>
                  <p className="text-sm mb-4" style={{ color: '#4a6b66' }}>
                    {order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                  </p>
                  <button onClick={() => order.items.forEach(i => addItem(i))}
                    className="text-xs font-bold px-4 py-2 rounded-xl transition-all hover:scale-105"
                    style={{ background: '#EAF3F1', color: '#6FAF9F' }}>
                    🔄 Reorder
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
