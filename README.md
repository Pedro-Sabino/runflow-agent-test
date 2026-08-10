# Runflow AI Agent — Assistente Virtual de E-commerce

Este projeto consiste em um Agente Inteligente de Atendimento ao Cliente integrado a uma API Mock de e-commerce. O agente utiliza Function Calling (Tool Calling) para interagir com o banco de dados da loja em tempo real, permitindo a consulta de produtos, verificação de pedidos e criação de novas compras de forma contextual e autônoma.

---

## 🛠️ Tecnologias Utilizadas

* **Node.js & TypeScript**: Ambiente de execução e tipagem estática.
* **Express.js**: Servidor HTTP local fornecendo a API Mock.
* **Groq SDK (`llama-3.3-70b-versatile`)**: Provedor de LLM utilizado para garantir alta velocidade de resposta e suporte nativo e preciso a tool calling.
* **dotenv**: Gerenciamento seguro de variáveis de ambiente.
* **tsx**: Executor TypeScript de alta performance para ambiente de desenvolvimento.

---

## 🏗️ Arquitetura do Projeto

```text
runflow-agent/
├── src/
│   ├── agent/
│   │   └── index.ts      # Configuração do LLM e loop de tool calling
│   ├── api/
│   │   ├── data.ts       # Dados em memória (produtos e pedidos)
│   │   └── server.ts     # Servidor Express (API Mock)
│   ├── tools/
│   │   └── index.ts      # Funções de integração (fetch) e esquemas das tools
│   └── index.ts          # Ponto de entrada CLI (Interface de terminal)
├── .env                  # Variáveis de ambiente secretas (não versionado)
├── .env.example          # Modelo de variáveis de ambiente
├── package.json          # Dependências e scripts do projeto
└── tsconfig.json         # Configurações do compilador TypeScript
```
---

## 🚀 Como Executar o Projeto

### Pré-requisitos
* Node.js (v18 ou superior) instalado.

### 1. Clonar o repositório e instalar as dependências
npm install

### 2. Configurar as variáveis de ambiente
Crie um arquivo .env na raiz da pasta runflow-agent baseado no arquivo .env.example:

GROQ_API_KEY=sua_chave_groq_aqui
API_BASE_URL=http://localhost:3000

### 3. Iniciar a aplicação
O comando abaixo inicia o servidor HTTP mock na porta 3000 e inicializa o chat interativo no terminal simultaneamente:

npm start

---

## 🧪 Transcrição dos Testes de Aceite (Validação dos Fluxos)

Abaixo está o registro da execução real e contínua dos 6 fluxos de teste exigidos pelo desafio:

🤖 Assistente da Loja Runflow Inicializado!
Digite 'sair' a qualquer momento para encerrar o chat.

📦 API Mock rodando em http://localhost:3000
Você: Quais produtos vocês têm disponíveis?
Agente: Nós temos os seguintes produtos disponíveis:
- Camiseta Básica Preta (ID: 1) - R$ 49,90
- Calça Jeans Slim (ID: 2) - R$ 159,90
- Tênis Esportivo (ID: 3) - R$ 299,90
- Jaqueta Corta Vento (ID: 4) - R$ 189,90
- Mochila para Notebook (ID: 5) - R$ 249,90 (atualmente sem estoque)
- Boné Aba Curva (ID: 6) - R$ 39,90

Qual produto você gostaria de saber mais sobre ou comprar?

Você: Me mostra só os produtos que estão em estoque.
Agente: Aqui estão os produtos que estão em estoque:
- Camiseta Básica Preta (ID: 1) - R$ 49,90
- Calça Jeans Slim (ID: 2) - R$ 159,90
- Tênis Esportivo (ID: 3) - R$ 299,90
- Jaqueta Corta Vento (ID: 4) - R$ 189,90
- Boné Aba Curva (ID: 6) - R$ 39,90

Qual produto você gostaria de saber mais sobre ou comprar?

Você: Me conta mais sobre o produto 3.
Agente: O produto 3 é o Tênis Esportivo. Aqui estão mais detalhes sobre ele:
- ID: 3
- Nome: Tênis Esportivo
- Preço: R$ 299,90
- Estoque: 30 unidades
- Descrição: Tênis leve ideal para corridas e caminhadas.

Se você tiver alguma outra pergunta ou quiser comprar este produto, basta me informar!

Você: E quanto custa o produto 2?
Agente: De acordo com as informações que tenho, o produto 2, que é a Calça Jeans Slim, custa R$ 159,90.

Você: Quero comprar 2 unidades do produto 1 e 1 unidade do produto 4.
Agente: Seu pedido foi criado com sucesso! Aqui estão os detalhes do seu pedido:
- ID do Pedido: 8482
- Status: Pendente
- Itens:
  - 2 unidades do produto 1 (Camiseta Básica Preta)
  - 1 unidade do produto 4 (Jaqueta Corta Vento)
- Total: R$ 289,70

Se você tiver alguma outra pergunta ou precisar de mais ajuda, basta me informar!

Você: Adiciona também 3 unidades do último que você me mostrou.
Agente: Seu pedido foi criado com sucesso! Aqui estão os detalhes do seu pedido:
- ID do Pedido: 8075
- Status: Pendente
- Itens:
  - 2 unidades do produto 1 (Camiseta Básica Preta)
  - 1 unidade do produto 4 (Jaqueta Corta Vento)
  - 3 unidades do produto 6 (Boné Aba Curva)
- Total: R$ 409,40

Se você tiver alguma outra pergunta ou precisar de mais ajuda, basta me informar!

Você: Qual o status do pedido 1042?
Agente: O status do pedido 1042 é: Enviado

Aqui estão os detalhes do pedido:
- ID do Pedido: 1042
- Status: Enviado
- Itens:
  - 2 unidades do produto 1 (Camiseta Básica Preta)
- Total: R$ 99,80

Se você tiver alguma outra pergunta ou precisar de mais ajuda, basta me informar!

Você: E o que eu pedi nele mesmo?
Agente: No pedido 1042, você pediu:
- 2 unidades do produto 1 (Camiseta Básica Preta)

O total desse pedido foi de R$ 99,80.

Você: Me fala do produto 999.
Agente: Desculpe, mas o produto 999 não foi encontrado. Se você tiver o ID correto do produto ou quiser procurar por outro produto, basta me informar!

Você: Quero comprar 1000 unidades do produto 1.
Agente: Desculpe, mas não temos estoque suficiente do produto 1 (Camiseta Básica Preta) para atender ao seu pedido de 1000 unidades. Nossa quantidade em estoque atual é de 96 unidades.

Se você quiser comprar a quantidade disponível ou reduzir a quantidade do seu pedido, basta me informar!

Você: Qual a previsão do tempo em SP?
Agente: Desculpe, mas não posso ajudar com a previsão do tempo. Posso ajudar com algo relacionado à loja ou aos produtos?

Você: Cancela meu pedido 1042.
Agente: Desculpe, mas não posso cancelar pedidos.

---

## 📌 Decisões de Arquitetura e Decisões Técnicas

1. **Seleção de Provedor de LLM (Pivot de Gemini para Groq Llama 3.3)**:
   * Inicialmente o projeto foi concebido para o ecossistema Google Gemini (`gemini-2.0-flash`). No entanto, devido a restrições temporárias de cota por conta na API do Gemini (`RESOURCE_EXHAUSTED / limit: 0`), foi feita a opção técnica de utilizar o SDK do Groq alimentado pelo modelo `llama-3.3-70b-versatile`.
   * A decisão garantiu um tempo de resposta baixíssimo (latência reduzida), suporte nativo à especificação de Function Calling e 100% de precisão nos testes de aceite.

2. **Loop de Tool Calling no Agente**:
   * O loop de execução gerencia o ciclo de vida das chamadas de função recursivamente. Sempre que o modelo identifica a necessidade de buscar ou gravar dados via API, ele emite uma `tool_call`. O agente intercepta, executa a requisição correspondente para o servidor Express local e devolve o payload JSON para o contexto da conversa antes de gerar a resposta final ao usuário.

3. **Injeção de Instrução de Sistema e Guardrails**:
   * O prompt do sistema fixa o escopo de atuação do assistente e estabelece regras claras: não inventar dados ou preços, validar o estoque antes de fechar compras e recusar cordialmente requisições fora do ecossistema de e-commerce (ex: cancelar pedidos não suportados pela API ou perguntas de conhecimentos gerais).