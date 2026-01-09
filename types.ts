
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  weight: string;
  description: string;
  image: string;
  specs: {
    origin: string;
    altitude: string;
    varietal: string;
    process: string;
    roastLevel: string;
    notes: string[];
    roastDate: string;
  };
  brewing: {
    phin: string;
    espresso: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ProcessStep {
  title: string;
  description: string;
  image: string;
}
