import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast } = useCart();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-2xl shadow-xl text-white text-sm font-medium flex items-center gap-2"
          style={{ background: toast.type === 'error' ? '#e74c3c' : '#2F5D56' }}
        >
          <span>{toast.type === 'error' ? '❌' : '✅'}</span>
          {toast.msg}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
