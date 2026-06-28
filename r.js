const readline = require('node:readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('What is your favorite programming language? ', (answer) => {
  console.log(`Cool! You chose: ${answer}`);
  rl.close();
});
