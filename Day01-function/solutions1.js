// question:1
function calculateArea(length, width) {
  return length * width;
}
const area1 = calculateArea(5, 10);
const area2 = calculateArea(7, 3);
console.log(area1);
console.log(area2);

// question:2
function greetUser(name, greeting = "Hello") {
  return `${greeting}, ${name}`;
}

const greet1 = greetUser("Alice");
const greet2 = greetUser("Bob", "Good Morning");
console.log(greet1);
console.log(greet2);

// question:3

// version:1
const multiply = (a, b) => {
  return a * b;
};
// version:2
const multiplies = (a, b) => a * b;

// version:3
const multiplied = function (a, b) {
  return a * b;
};

// question:4 Rest Parameters

// function findMax(num1, num2, ...rest) {
//   rest.push(num1);
//   rest.push(num2);
//   rest.sort((a, b) => a - b);
//   const lastIndex = rest.length - 1;
//   return rest[lastIndex];
// }
// const maxNum = findMax(1, 2, 3, 4, 5, 6);
// console.log(maxNum);

function findMax(...numbers) {
  let maxNum = numbers[0];
  for (num of numbers) {
    if (num > maxNum) {
      maxNum = num;
    }
  }
  return maxNum;
}
const maxNum = findMax(1, 2, 3, 4, 5, 6);
console.log(maxNum);

// cleaner appraoch

function findMax2(...numbers) {
  return Math.max(...numbers);
}
console.log(findMax2(100, 85, 12, 10, 522, 85545, 10));

// question:5

function calculateTax(price, taxRate) {
  return price * taxRate;
}
const taxRate1 = calculateTax(100, 0.15);
const taxRate2 = calculateTax(200, 0.1);
console.log(taxRate1);
console.log(taxRate2);
