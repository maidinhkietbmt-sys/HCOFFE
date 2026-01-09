
import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { USPs } from './components/USPs';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StorySection } from './components/StorySection';
import { Cart } from './components/Cart';
import { Footer } from './components/Footer';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const handleAddToCart = useCallback((product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const handleUpdateQuantity = useCallback((id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== id));
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={setActivePage}
      />

      <main className="pt-20">
        {activePage === 'home' && (
          <>
            <Hero 
              onShopClick={() => setActivePage('shop')}
              onStoryClick={() => setActivePage('story')}
            />
            <USPs />
            <section className="py-24 bg-heritage-cream">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                  <div>
                    <span className="text-heritage-gold uppercase tracking-[0.3em] font-bold text-sm mb-4 block">Gợi ý hôm nay</span>
                    <h2 className="text-4xl font-serif font-bold text-coffee-800">Sản Phẩm Tiêu Biểu</h2>
                  </div>
                  <button 
                    onClick={() => setActivePage('shop')}
                    className="mt-6 md:mt-0 text-coffee-800 font-bold uppercase text-xs tracking-[0.2em] border-b-2 border-heritage-gold pb-1 hover:text-heritage-gold transition-colors"
                  >
                    Xem tất cả bộ sưu tập
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {PRODUCTS.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onViewDetails={setSelectedProduct}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>
            </section>
            <section className="bg-coffee-900 py-24">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-serif text-heritage-cream font-bold mb-8 italic italic">
                  "Cà phê không chỉ là thức uống, nó là sự kết nối tâm hồn và di sản."
                </h2>
                <div className="w-20 h-[2px] bg-heritage-gold mx-auto mb-8" />
                <button 
                  onClick={() => setActivePage('story')}
                  className="px-10 py-4 bg-transparent border border-heritage-gold text-heritage-gold font-bold uppercase tracking-widest hover:bg-heritage-gold hover:text-white transition-all"
                >
                  Khám phá hành trình Farm-to-Cup
                </button>
              </div>
            </section>
          </>
        )}

        {activePage === 'shop' && (
          <section className="py-24 min-h-[60vh]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-16">
                <h2 className="text-4xl font-serif font-bold text-coffee-800 mb-4">Bộ Sưu Tập Cà Phê</h2>
                <p className="text-coffee-600">Tuyển chọn những dòng hạt cao cấp nhất từ các vùng nguyên liệu trứ danh.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PRODUCTS.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onViewDetails={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {activePage === 'story' && (
          <StorySection />
        )}
      </main>

      <Footer />

      <ProductDetailModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={handleAddToCart}
      />

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
      />
    </div>
  );
};

export default App;
