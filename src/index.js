
const helloWorld = () => "Hello World";
console.log(helloWorld());


const square = x => x * x;
console.log(square(5));


const isEven = num => num % 2 === 0;
console.log(isEven(4));


const add = (a, b) => a + b;
console.log(add(3, 4));


const getLength = str => str.length;
console.log(getLength("JavaScript"));


const greet = name => "Cześć, " + name;
console.log(greet("Ania"));


const numbers = [2, 4, 6];
const squaredNumbers = numbers.map(n => n * n);
console.log(squaredNumbers);


const toUpper = str => str.toUpperCase();
console.log(toUpper("fajnie123"));