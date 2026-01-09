
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, onAddToCart }) => {
  return (
    <div className="group bg-white border border-coffee-100 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div 
        className="relative h-80 overflow-hidden cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="px-6 py-2 bg-heritage-cream text-coffee-900 font-bold uppercase text-xs tracking-widest rounded-sm">
            Xem Chi Tiết
          </button>
        </div>
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-heritage-gold text-white text-[10px] uppercase font-bold tracking-widest">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-coffee-800 leading-tight pr-4">{product.name}</h3>
          <span className="text-coffee-900 font-bold whitespace-nowrap">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
          </span>
        </div>
        <p className="text-coffee-500 text-sm mb-6 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-coffee-50">
          <span className="text-coffee-400 text-xs font-medium uppercase tracking-wider">{product.weight}</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="flex items-center text-heritage-gold font-bold text-xs uppercase tracking-widest hover:text-coffee-800 transition-colors"
          >
            Thêm vào giỏ
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
