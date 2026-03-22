import { createContext, useContext, useReducer, useState } from 'react';

const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.id === action.item.id);
      if (existing) {
        return { ...state, items: state.items.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case 'UPDATE_QTY':
      return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i) };
    case 'CLEAR':
      return { ...state, items: [] };
    case 'SET_NOTE':
      return { ...state, note: action.note };
    case 'SET_PAYMENT':
      return { ...state, payment: action.payment };
    case 'SET_USER':
      return { ...state, user: action.user };
    case 'APPLY_COUPON':
      return { ...state, coupon: action.coupon, discount: action.discount };
    default:
      return state;
  }
}

const initialState = {
  items: [],
  note: '',
  payment: 'Pay on Delivery',
  user: { name: '', phone: '', address: '' },
  coupon: '',
  discount: 0,
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderStatus, setOrderStatus] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);
  const [toast, setToast] = useState(null);

  const total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountedTotal = total - (total * state.discount / 100);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function addItem(item) {
    dispatch({ type: 'ADD', item });
    showToast(`${item.name} added to cart`);
  }

  function sendWhatsApp() {
    if (state.items.length === 0) return;
    const lines = state.items.map(i => `${i.qty}x ${i.name} - ₦${(i.price * i.qty).toLocaleString()}`).join('\n');
    const message = `Hello Chi Chi Enterprises,\n\nI want to order:\n\n${lines}\n\nTotal: ₦${discountedTotal.toLocaleString()}${state.discount > 0 ? ` (${state.discount}% off)` : ''}\n\nPayment: ${state.payment}${state.note ? `\nNote: ${state.note}` : ''}\n\nName: ${state.user.name || '[Your Name]'}\nPhone: ${state.user.phone || '[Your Phone]'}\nAddress: ${state.user.address || '[Your Address]'}`;
    const phone = '2347074165672';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
    const order = { id: Date.now(), items: [...state.items], total: discountedTotal, date: new Date().toLocaleString(), status: 'Pending' };
    setOrderHistory(prev => [order, ...prev]);
    setOrderStatus('Pending');
    dispatch({ type: 'CLEAR' });
    setCartOpen(false);
    showToast('Order sent via WhatsApp!');
  }

  return (
    <CartContext.Provider value={{ state, dispatch, cartOpen, setCartOpen, total, discountedTotal, addItem, sendWhatsApp, orderStatus, setOrderStatus, orderHistory, toast, showToast }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
