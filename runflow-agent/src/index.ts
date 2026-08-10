import readline from 'readline';
import { startApi } from './api/server';
import { sendMessageToAgent } from './agent';

startApi();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n🤖 Assistente da Loja Runflow Inicializado!");
console.log("Digite 'sair' a qualquer momento para encerrar o chat.\n");

function askQuestion() {
  rl.question('Você: ', async (input) => {
    if (input.toLowerCase() === 'sair' || input.toLowerCase() === 'exit') {
      console.log('Atendimento encerrado. Até logo!');
      rl.close();
      process.exit(0);
    }

    if (input.trim() === '') {
        askQuestion();
        return;
    }

    process.stdout.write('Agente (pensando...)\r');
    
    const reply = await sendMessageToAgent(input);
    
    process.stdout.write('\x1b[2K\x1b[0G'); 
    console.log(`Agente: ${reply}\n`);
    
    askQuestion();
  });
}

setTimeout(() => {
    askQuestion();
}, 500);