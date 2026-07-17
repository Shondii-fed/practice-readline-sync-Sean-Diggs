const readline = require('readline-sync');

let name = readline.question('Hi, what is your name?');
console.log();
console.log("Welcome, " + name + " please take the time to answer the next 5 questions to see how well you learned Values, Data Types, and Operations.");
console.log();

let quest1 = readline.question('What are the 7 primitive data types?');
let quest2 = readline.question('Name the 6 falsy values that gives the output of false.');
let quest3 = readline.question('What is the difference between Type Casting and Type Coercion?');
let quest4 = readline.question('Which arithmetic operator has 2 functions?');
let quest5 = readline.questionInt('On a scale of 1 to 5, how well do you think you understood the material from this section?');

console.log();
console.log('-------ANSWER SUMMARY-------');
console.log('For question 1, you answered: ' + quest1);
console.log('For question 2, you answered: ' + quest2);
console.log('For question 3, you answered: ' + quest3);
console.log('For question 4, you answered: ' + quest4);
console.log('For question 5, you answered: ' + quest5);
