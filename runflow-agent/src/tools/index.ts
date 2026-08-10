import dotenv from 'dotenv';
dotenv.config();

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

export async function listProducts() {
  const response = await fetch(`${API_BASE_URL}/products`);
  return response.json();
}

export async function getProduct(id: number) {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);
  return response.json();
}

export async function getOrderStatus(id: number) {
  const response = await fetch(`${API_BASE_URL}/orders/${id}`);
  return response.json();
}

export async function createOrder(items: { productId: number; quantity: number }[]) {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(items),
  });
  return response.json();
}

export const agentTools: any = [
  {
    type: "function",
    function: {
      name: "list_products",
      description: "Lista todos os produtos disponíveis na loja, retornando nome, preço, ID e estoque.",
    }
  },
  {
    type: "function",
    function: {
      name: "get_product",
      description: "Busca os detalhes completos de um produto específico usando o seu ID.",
      parameters: {
        type: "object",
        properties: {
          id: { type: "number", description: "O ID numérico do produto." }
        },
        required: ["id"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_order_status",
      description: "Busca as informações e o status atual de um pedido usando o seu ID.",
      parameters: {
        type: "object",
        properties: {
          id: { type: "number", description: "O ID numérico do pedido." }
        },
        required: ["id"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "create_order",
      description: "Cria um novo pedido para o cliente. Recebe uma lista de itens com o ID do produto e a quantidade desejada.",
      parameters: {
        type: "object",
        properties: {
          items: {
            type: "array",
            description: "Lista de produtos a serem comprados.",
            items: {
              type: "object",
              properties: {
                productId: { type: "number", description: "ID numérico do produto." },
                quantity: { type: "number", description: "Quantidade desejada deste produto." }
              },
              required: ["productId", "quantity"]
            }
          }
        },
        required: ["items"]
      }
    }
  }
];