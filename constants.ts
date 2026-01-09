
import { Product, ProcessStep } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'robusta-honey',
    name: 'ROBUSTA HONEY CAO CẤP',
    category: 'Single Origin',
    price: 245000,
    weight: '500g',
    description: 'Vị đậm đà, hậu ngọt sâu, hương thơm quả chín tự nhiên. Phù hợp cho Gu cà phê phin truyền thống hoặc Espresso mạnh.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800',
    specs: {
      origin: "Buôn Ma Thuột / Cư M'gar, Đắk Lắk",
      altitude: '800m+',
      varietal: '100% Robusta sẻ (Sàng 18)',
      process: 'Honey Process (Sơ chế mật)',
      roastLevel: 'Medium Dark (Nâu đậm)',
      notes: ['Chocolate đen', 'Caramen', 'Hương trái cây chín nhẹ'],
      roastDate: 'Cam kết rang mới trong vòng 48h trước khi gửi'
    },
    brewing: {
      phin: 'Tỷ lệ 1:4 (25g cà phê - 100ml nước sôi)',
      espresso: '18g cho double shot'
    }
  },
  {
    id: 'arabica-cau-dat',
    name: 'ARABICA CẦU ĐẤT PREMIUM',
    category: 'Specialty Coffee',
    price: 380000,
    weight: '500g',
    description: 'Hương thơm thanh tao của hoa cỏ, vị chua nhẹ nhàng của trái cây nhiệt đới và hậu vị ngọt thanh thoát.',
    image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=800',
    specs: {
      origin: 'Cầu Đất, Đà Lạt',
      altitude: '1500m - 1650m',
      varietal: 'Typica & Bourbon',
      process: 'Washed Process (Sơ chế ướt)',
      roastLevel: 'Medium (Nâu vừa)',
      notes: ['Hương hoa', 'Cam quýt', 'Hạnh nhân'],
      roastDate: 'Rang mới mỗi ngày'
    },
    brewing: {
      phin: 'Tỷ lệ 1:3 (20g cà phê - 60ml nước)',
      espresso: '17.5g cho chuẩn vị Specialty'
    }
  },
  {
    id: 'heritage-blend',
    name: 'HERITAGE SIGNATURE BLEND',
    category: 'Signature Mix',
    price: 295000,
    weight: '500g',
    description: 'Sự cân bằng hoàn hảo giữa vị đậm của Robusta Đắk Lắk và hương thơm tinh tế của Arabica Cầu Đất.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    specs: {
      origin: 'Đắk Lắk & Lâm Đồng',
      altitude: 'Đa dạng',
      varietal: '70% Robusta - 30% Arabica',
      process: 'Phối trộn sau rang',
      roastLevel: 'Medium Dark',
      notes: ['Socola sữa', 'Hạt rang', 'Mật ong'],
      roastDate: 'Giao ngay sau khi phối trộn'
    },
    brewing: {
      phin: 'Tỷ lệ 1:4 truyền thống',
      espresso: 'Cực phẩm cho Cappuccino/Latte'
    }
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Tuyển chọn (Selection)',
    description: 'Chỉ thu hái những trái cà phê chín đỏ (tỷ lệ chín >95%), loại bỏ hoàn toàn trái xanh và lép để đảm bảo sự đồng nhất.',
    image: 'https://images.unsplash.com/photo-1524350303359-24b124d8169b?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Sơ chế (Processing)',
    description: 'Kiểm soát quá trình lên men tự nhiên và phơi trên giàn cao trong nhà kính để tránh tạp chất và độ ẩm ổn định.',
    image: 'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Rang xay (Roasting)',
    description: 'Sử dụng máy rang công nghệ Hot Air hồi khí, kiểm soát biểu đồ nhiệt (profile) chính xác cho từng mẻ rang.',
    image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Kiểm định (Cupping)',
    description: 'Đội ngũ chuyên gia thử nếm (Q-Graders) đánh giá chất lượng để đảm bảo hương vị đồng nhất trước khi đóng gói.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800'
  }
];
