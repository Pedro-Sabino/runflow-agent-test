import express, { Request, Response } from 'express';
import { products, orders, Order, OrderItem } from './data';

const app = express();
app.use(express.json());

// GET /products - Lista produtos disponíveis
app.get('/products', (req: Request, res: Response) => {
  res.json(products);
});

// GET /products/:id - Detalhes de um produto específico
app.get('/products/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseInt(req.params.id as string);
  const product = products.find(p => p.id === id);
  
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Produto não encontrado.' });
  }
});

// GET /orders/:id - Busca um pedido pelo ID
app.get('/orders/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseInt(req.params.id as string);
  const order = orders.find(o => o.id === id);
  
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ error: 'Pedido não encontrado.' });
  }
});

// POST /orders - Cria um pedido novo
app.post('/orders', (req: Request, res: Response): void => {
  const items: OrderItem[] = req.body;
  
  if (!Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: 'Formato inválido. Esperado um array de { productId, quantity }.' });
    return;
  }

  let total = 0;
  
  for (const item of items) {
    const product = products.find(p => p.id === item.productId);
    
    if (!product) {
      res.status(404).json({ error: `Produto com ID ${item.productId} não encontrado.` });
      return;
    }
    
    if (product.stock < item.quantity) {
      res.status(400).json({ error: `Estoque insuficiente para o produto '${product.name}'. Estoque atual: ${product.stock}` });
      return;
    }
    
    total += product.price * item.quantity;
  }

  for (const item of items) {
    const product = products.find(p => p.id === item.productId)!;
    product.stock -= item.quantity;
  }

  const newOrder: Order = {
    id: Math.floor(Math.random() * 8000) + 2000,
    status: 'pending',
    items,
    total: parseFloat(total.toFixed(2))
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

export function startApi() {
  const PORT = process.env.PORT || 3000;
  return app.listen(PORT, () => {
    console.log(`📦 API Mock rodando em http://localhost:${PORT}`);
  });
}