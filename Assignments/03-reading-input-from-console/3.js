const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter seconds: ', (input) => {

  let totalSeconds = parseInt(input);

  let minutes = Math.floor(totalSeconds / 60);
  let seconds = totalSeconds % 60;

  console.log(`${totalSeconds} seconds is ${minutes} minutes and ${seconds} seconds`);

  rl.close();
});