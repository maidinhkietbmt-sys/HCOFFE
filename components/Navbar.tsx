
import React from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onNavigate }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-heritage-cream/90 backdrop-blur-md z-50 border-b border-coffee-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <h1 className="text-2xl font-serif font-bold text-coffee-800 tracking-tight">HERITAGE <span className="text-heritage-gold font-light">COFFEE</span></h1>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button onClick={() => onNavigate('home')} className="text-coffee-800 hover:text-heritage-gold transition-colors font-medium">Trang Chủ</button>
            <button onClick={() => onNavigate('shop')} className="text-coffee-800 hover:text-heritage-gold transition-colors font-medium">Sản Phẩm</button>
            <button onClick={() => onNavigate('story')} className="text-coffee-800 hover:text-heritage-gold transition-colors font-medium">Câu Chuyện</button>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-coffee-800 hover:text-heritage-gold transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-heritage-gold rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
