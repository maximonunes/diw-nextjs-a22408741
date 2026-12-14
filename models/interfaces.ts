// Tipos dos dados devolvidos pela API da DEISI Shop

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: string; // a API devolve o preço como texto, ex.: "22.50"
  description: string;
  category: string;
  image: string; // caminho relativo, ex.: "/media/produto_imagens/..."
  rating: Rating;
}

export interface Category {
  id: number;
  name: string;
}

// pedido enviado para POST /buy
export interface BuyRequest {
  products: number[];
  student: boolean;
  coupon: string;
  name: string;
}

// resposta de POST /buy
export interface BuyResponse {
  totalCost: string;
  reference: string;
  message: string;
  error?: string;
}
