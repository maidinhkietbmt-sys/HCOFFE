
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-coffee-900 text-heritage-cream py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold tracking-tight">HERITAGE <span className="text-heritage-gold font-light">COFFEE</span></h2>
            <p className="text-heritage-cream/60 leading-relaxed text-sm">
              Chúng tôi không chỉ bán cà phê, chúng tôi kể câu chuyện về di sản nông nghiệp Việt Nam qua từng hạt rang mộc nguyên bản.
            </p>
            <div className="flex space-x-4">
              {/* Social icons placeholder */}
              <div className="w-10 h-10 border border-heritage-cream/20 flex items-center justify-center rounded-full hover:border-heritage-gold hover:text-heritage-gold transition-colors cursor-pointer">FB</div>
              <div className="w-10 h-10 border border-heritage-cream/20 flex items-center justify-center rounded-full hover:border-heritage-gold hover:text-heritage-gold transition-colors cursor-pointer">IG</div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Chính Sách</h4>
            <ul className="space-y-4 text-heritage-cream/60 text-sm">
              <li><a href="#" className="hover:text-heritage-gold transition-colors">Chính sách đổi trả</a></li>
              <li><a href="#" className="hover:text-heritage-gold transition-colors">Chính sách vận chuyển</a></li>
              <li><a href="#" className="hover:text-heritage-gold transition-colors">Điều khoản dịch vụ</a></li>
              <li><a href="#" className="hover:text-heritage-gold transition-colors">Chính sách bảo mật</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Liên Kết</h4>
            <ul className="space-y-4 text-heritage-cream/60 text-sm">
              <li><a href="#" className="hover:text-heritage-gold transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-heritage-gold transition-colors">Cửa hàng</a></li>
              <li><a href="#" className="hover:text-heritage-gold transition-colors">Cẩm nang pha chế</a></li>
              <li><a href="#" className="hover:text-heritage-gold transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Đăng Ký Bản Tin</h4>
            <p className="text-heritage-cream/60 text-sm mb-6">Nhận thông báo về các mẻ rang mới nhất và ưu đãi đặc quyền.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Email của bạn" 
                className="bg-coffee-800 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-heritage-gold outline-none" 
              />
              <button className="bg-heritage-gold text-white font-bold uppercase text-xs tracking-widest py-3 hover:bg-opacity-90 transition-all">
                Đăng Ký
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-heritage-cream/10 flex flex-col md:flex-row justify-between items-center text-heritage-cream/40 text-xs">
          <p>© 2024 Heritage Coffee Roasters. All rights reserved.</p>
          <p className="mt-4 md:mt-0 font-medium">Thiết kế bởi Senior Engineer</p>
        </div>
      </div>
    </footer>
  );
};
