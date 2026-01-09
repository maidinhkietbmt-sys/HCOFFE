
import React from 'react';
import { PROCESS_STEPS } from '../constants';

export const StorySection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-heritage-gold uppercase tracking-[0.3em] font-bold text-sm mb-4 block">Quy Trình Khép Kín</span>
          <h2 className="text-4xl font-serif font-bold text-coffee-800 mb-6 italic">Hành Trình Từ Nông Trại Đến Tách Cà Phê</h2>
          <p className="text-coffee-600 leading-relaxed">
            Chúng tôi kiểm soát mọi giai đoạn từ lúc thu hoạch đến khi hạt cà phê được rang chín, đảm bảo sự minh bạch và chất lượng thượng hạng nhất.
          </p>
        </div>

        <div className="space-y-24">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className={`flex flex-col md:items-center gap-12 ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              <div className="md:w-1/2">
                <div className="relative group overflow-hidden">
                  <img 
                    src={step.image} 
                    alt={step.title} 
                    className="w-full aspect-[4/3] object-cover rounded-sm shadow-lg transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-heritage-gold flex items-center justify-center text-white text-3xl font-serif font-bold italic shadow-xl">
                    0{idx + 1}
                  </div>
                </div>
              </div>
              <div className="md:w-1/2">
                <h3 className="text-2xl font-bold text-coffee-800 mb-6 flex items-center gap-4">
                  <span className="w-10 h-[2px] bg-heritage-gold hidden md:block" />
                  {step.title}
                </h3>
                <p className="text-coffee-600 text-lg leading-loose">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
