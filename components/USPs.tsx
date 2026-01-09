
import React from 'react';

const USP_DATA = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Nguồn gốc minh bạch',
    description: 'Canh tác bền vững tại các nông trại tuyển chọn vùng Đắk Lắk & Đà Lạt.'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Công nghệ rang Hot-Air',
    description: 'Giữ trọn hương vị tự nhiên nhất của hạt cà phê, tuyệt đối không tẩm hương liệu.'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Tươi mới mỗi ngày',
    description: 'Chỉ tiến hành rang và đóng gói khi có đơn đặt hàng, đảm bảo độ tươi tối đa.'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
    title: 'Giao hàng hỏa tốc',
    description: 'Đóng gói tiêu chuẩn chuyên nghiệp, bảo quản hương thơm và chất lượng vượt trội.'
  }
];

export const USPs: React.FC = () => {
  return (
    <section className="py-24 bg-heritage-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {USP_DATA.map((usp, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="p-4 bg-coffee-100 rounded-full text-heritage-gold mb-6">
                {usp.icon}
              </div>
              <h3 className="text-xl font-bold text-coffee-800 mb-3">{usp.title}</h3>
              <p className="text-coffee-600 leading-relaxed">{usp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
