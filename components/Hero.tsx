
import React from 'react';

interface HeroProps {
  onShopClick: () => void;
  onStoryClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick, onStoryClick }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover filter brightness-[0.4]"
          alt="Coffee Beans Background"
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <span className="text-heritage-gold uppercase tracking-[0.3em] font-medium text-sm mb-6 block opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]">
          Nông Trại Đắk Lắk
        </span>
        <h2 className="text-4xl md:text-7xl font-serif text-heritage-cream font-bold mb-6 opacity-0 animate-[fadeIn_0.8s_ease-out_0.2s_forwards]">
          Di Sản Cà Phê Nguyên Bản Từ Nông Trại
        </h2>
        <p className="text-lg md:text-xl text-heritage-cream/80 mb-10 max-w-2xl mx-auto opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
          100% Cà phê hạt rang mộc, tuyển chọn thủ công theo quy trình "Farm to Cup", mang trọn vẹn hương vị đất trời Tây Nguyên.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
          <button 
            onClick={onShopClick}
            className="w-full sm:w-auto px-8 py-4 bg-heritage-gold text-white font-bold rounded-sm hover:bg-opacity-90 transition-all transform hover:scale-105"
          >
            Khám Phá Bộ Sưu Tập
          </button>
          <button 
            onClick={onStoryClick}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-heritage-cream text-heritage-cream font-bold rounded-sm hover:bg-heritage-cream hover:text-coffee-900 transition-all"
          >
            Tìm Hiểu Câu Chuyện
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};
