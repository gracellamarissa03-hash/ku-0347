const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter miles: ', (input) => {

  let miles = parseFloat(input);
  let kilometers = miles * 1.60934;

  console.log(`${miles} miles is equal to ${kilometers} kilometers`);

  rl.close();
});