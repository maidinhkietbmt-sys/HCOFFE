
import React from 'react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-coffee-900/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-heritage-cream w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl flex flex-col md:flex-row">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-coffee-400 hover:text-coffee-800 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="md:w-1/2">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover min-h-[400px]" />
        </div>

        <div className="md:w-1/2 p-8 md:p-12">
          <span className="text-heritage-gold uppercase tracking-[0.2em] text-xs font-bold mb-2 block">{product.category}</span>
          <h2 className="text-3xl font-serif font-bold text-coffee-800 mb-4">{product.name}</h2>
          <p className="text-2xl text-coffee-900 font-bold mb-6">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
            <span className="text-sm font-normal text-coffee-400 ml-2">/ {product.weight}</span>
          </p>
          
          <p className="text-coffee-600 mb-8 leading-relaxed italic border-l-2 border-heritage-gold pl-4">
            "{product.description}"
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-coffee-800 mb-4 border-b border-coffee-200 pb-2">
                Thông số kỹ thuật (Technical Specs)
              </h4>
              <div className="grid grid-cols-2 gap-y-3 text-sm">
                <span className="text-coffee-400">Vùng nguyên liệu:</span>
                <span className="text-coffee-800 font-medium">{product.specs.origin}</span>
                
                <span className="text-coffee-400">Độ cao (Altitude):</span>
                <span className="text-coffee-800 font-medium">{product.specs.altitude}</span>
                
                <span className="text-coffee-400">Giống hạt:</span>
                <span className="text-coffee-800 font-medium">{product.specs.varietal}</span>
                
                <span className="text-coffee-400">Sơ chế:</span>
                <span className="text-coffee-800 font-medium">{product.specs.process}</span>
                
                <span className="text-coffee-400">Hương vị (Notes):</span>
                <span className="text-coffee-800 font-medium">{product.specs.notes.join(', ')}</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-coffee-800 mb-4 border-b border-coffee-200 pb-2">
                Hướng dẫn pha chế
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex flex-col">
                  <span className="text-coffee-400 font-bold text-[10px] uppercase">Pha Phin:</span>
                  <span className="text-coffee-700">{product.brewing.phin}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-coffee-400 font-bold text-[10px] uppercase">Espresso:</span>
                  <span className="text-coffee-700">{product.brewing.espresso}</span>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onAddToCart(product)}
            className="w-full mt-10 py-4 bg-coffee-800 text-white font-bold uppercase tracking-widest hover:bg-heritage-gold transition-colors flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Thêm Vào Giỏ Hàng
          </button>
        </div>
      </div>
    </div>
  );
};
