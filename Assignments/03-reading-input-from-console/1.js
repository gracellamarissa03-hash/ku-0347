const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter first number: ', (a) => {
  rl.question('Enter second number: ', (b) => {
    rl.question('Enter third number: ', (c) => {

      let num1 = parseFloat(a);
      let num2 = parseFloat(b);
      let num3 = parseFloat(c);

      let average = (num1 + num2 + num3) / 3;

      console.log(`The average of ${num1}, ${num2}, ${num3} is ${average}`);

      rl.close();
    });
  });
});