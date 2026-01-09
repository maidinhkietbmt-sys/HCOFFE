
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemoveItem, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className={`fixed inset-0 z-[100] transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-heritage-cream shadow-2xl flex flex-col">
        <div className="p-6 border-b border-coffee-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-coffee-800 uppercase tracking-widest">Giỏ Hàng Của Bạn</h2>
          <button onClick={onClose} className="text-coffee-400 hover:text-coffee-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-coffee-400 space-y-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="font-medium">Giỏ hàng đang trống</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="flex gap-4 group">
                <img src={item.product.image} alt={item.product.name} className="w-20 h-24 object-cover rounded-sm" />
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-coffee-800 mb-1">{item.product.name}</h3>
                  <p className="text-xs text-coffee-400 mb-2">{item.product.weight}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-coffee-200">
                      <button 
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="px-2 py-1 text-coffee-400 hover:text-coffee-800"
                      >
                        -
                      </button>
                      <span className="px-3 text-sm font-bold text-coffee-800">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="px-2 py-1 text-coffee-400 hover:text-coffee-800"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm font-bold text-coffee-900">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => onRemoveItem(item.product.id)}
                  className="text-coffee-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-coffee-100 bg-white">
          <div className="flex justify-between items-center mb-6">
            <span className="text-coffee-400 font-medium">Tổng cộng:</span>
            <span className="text-2xl font-serif font-bold text-coffee-900">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
            </span>
          </div>
          <button 
            disabled={items.length === 0}
            className="w-full py-4 bg-heritage-gold text-white font-bold uppercase tracking-widest hover:bg-opacity-90 transition-colors disabled:bg-coffee-200 disabled:cursor-not-allowed"
          >
            Thanh Toán Ngay
          </button>
        </div>
      </div>
    </div>
  );
};
