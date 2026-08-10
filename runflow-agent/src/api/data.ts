export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  description: string;
}

export interface OrderItem {
  productId: number;
  quantity: number;
}

export interface Order {
  id: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  total: number;
}

export const products: Product[] = [
  { id: 1, name: "Camiseta Básica Preta", price: 49.90, stock: 100, description: "Camiseta 100% algodão, muito confortável." },
  { id: 2, name: "Calça Jeans Slim", price: 159.90, stock: 50, description: "Calça jeans com modelagem slim e elastano." },
  { id: 3, name: "Tênis Esportivo", price: 299.90, stock: 30, description: "Tênis leve ideal para corridas e caminhadas." },
  { id: 4, name: "Jaqueta Corta Vento", price: 189.90, stock: 15, description: "Jaqueta resistente à água e ao vento." },
  { id: 5, name: "Mochila para Notebook", price: 249.90, stock: 0, description: "Mochila acolchoada para notebook até 15 polegadas." },
  { id: 6, name: "Boné Aba Curva", price: 39.90, stock: 80, description: "Boné ajustável em tecido respirável." }
];

export const orders: Order[] = [
  { id: 1042, status: 'shipped', items: [{ productId: 1, quantity: 2 }], total: 99.80 },
  { id: 1043, status: 'pending', items: [{ productId: 3, quantity: 1 }], total: 299.90 }
];