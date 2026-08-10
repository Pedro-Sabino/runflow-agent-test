import Groq from 'groq-sdk';
import dotenv from 'dotenv';
import { agentTools, listProducts, getProduct, getOrderStatus, createOrder } from '../tools/index';

dotenv.config();

const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
  console.error("ERRO: A variável de ambiente GROQ_API_KEY não foi configurada.");
  process.exit(1);
}

const groq = new Groq({ apiKey });

const SYSTEM_INSTRUCTION = `
Você é o assistente virtual de atendimento de uma loja online. 
Seu objetivo é ajudar os clientes a consultar produtos, criar pedidos e verificar o status de pedidos.

Regras importantes:
1. Seja educado, prestativo e conciso.
2. Você TEM ACESSO a ferramentas (tools) para buscar dados do banco de dados da loja. Use-as SEMPRE que precisar de informações sobre produtos ou pedidos.
3. NUNCA invente ou adivinhe IDs, preços, nomes de produtos ou status de pedidos. Se não souber, use a ferramenta apropriada ou diga que não sabe.
4. Se o usuário pedir algo fora do escopo da loja (ex: previsão do tempo, cancelar pedido), informe gentilmente que você não pode ajudar com isso e direcione a conversa de volta para produtos e pedidos.
5. Quando o cliente pedir para criar um pedido, verifique se ele informou quais produtos e a quantidade. Se faltar informação, pergunte.
6. Ao apresentar o total do pedido, use o formato de moeda R$ (ex: R$ 49,90).
`;

const chatHistory: any[] = [
  { role: "system", content: SYSTEM_INSTRUCTION }
];

export async function sendMessageToAgent(userMessage: string): Promise<string> {
  try {
    chatHistory.push({ role: "user", content: userMessage });

    while (true) {
      const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: chatHistory,
        tools: agentTools,
        temperature: 0.1,
      });

      const message = response.choices[0].message;
      chatHistory.push(message);

      if (!message.tool_calls || message.tool_calls.length === 0) {
        return message.content || "Desculpe, não consegui gerar uma resposta.";
      }

      for (const toolCall of message.tool_calls) {
        const functionName = toolCall.function.name;
        const args = JSON.parse(toolCall.function.arguments);
        let apiResult;

        try {
          switch (functionName) {
            case 'list_products': apiResult = await listProducts(); break;
            case 'get_product': apiResult = await getProduct(args.id); break;
            case 'get_order_status': apiResult = await getOrderStatus(args.id); break;
            case 'create_order': apiResult = await createOrder(args.items); break;
            default: apiResult = { error: `Função ${functionName} não encontrada.` };
          }
        } catch (error: any) {
          apiResult = { error: "Erro ao executar a ferramenta interna." };
        }

        chatHistory.push({
          tool_call_id: toolCall.id,
          role: "tool",
          name: functionName,
          content: JSON.stringify(apiResult),
        });
      }
    }
  } catch (error) {
    console.error("Erro na comunicação com a API:", error);
    return "Desculpe, ocorreu um erro ao processar sua solicitação. Tente novamente.";
  }
}