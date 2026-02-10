# JavaScript Functions - Practice Assignment

## Instructions
- Attempt all 20 questions
- Write clean, readable code
- Test your solutions with multiple test cases
- Use meaningful variable and function names
- Add comments where necessary
- Challenge yourself - don't look at solutions immediately!

---

## Questions

### Question 1: Basic Function
Write a function called `calculateArea` that takes two parameters `length` and `width` and returns the area of a rectangle.

**Example:**
```javascript
calculateArea(5, 10); // Should return 50
calculateArea(7, 3);  // Should return 21
```

---

### Question 2: Function with Default Parameters
Create a function `greetUser` that takes two parameters: `name` and `greeting`. The `greeting` parameter should have a default value of "Hello". The function should return a greeting message.

**Example:**
```javascript
greetUser("Alice");              // Should return "Hello, Alice!"
greetUser("Bob", "Good morning"); // Should return "Good morning, Bob!"
```

---

### Question 3: Arrow Function
Convert the following function to an arrow function:

```javascript
function multiply(a, b) {
  return a * b;
}
```

Write three versions:
1. With explicit return and curly braces
2. With implicit return (one-liner)
3. Store it in a variable

---

### Question 4: Rest Parameters
Write a function `findMax` that accepts any number of arguments and returns the maximum value among them. Use rest parameters.

**Example:**
```javascript
findMax(1, 5, 3, 9, 2);     // Should return 9
findMax(10, 20, 5, 15);     // Should return 20
findMax(7);                 // Should return 7
```

---

### Question 5: Pure Function
Write a pure function `calculateTax` that takes a `price` and `taxRate` as parameters and returns the total price including tax. Ensure the function is pure (no external dependencies).

**Example:**
```javascript
calculateTax(100, 0.15);  // Should return 115
calculateTax(200, 0.10);  // Should return 220
```

---

### Question 6: Impure to Pure
The following function is impure. Rewrite it as a pure function:

```javascript
let discount = 10;

function calculatePrice(price) {
  return price - discount;
}
```

---

### Question 7: Callback Function
Write a function `processArray` that takes an array and a callback function as parameters. The function should apply the callback to each element of the array and return a new array with the results.

**Example:**
```javascript
processArray([1, 2, 3, 4], function(num) {
  return num * 2;
});
// Should return [2, 4, 6, 8]
```

---

### Question 8: Higher Order Function - Filter
Create a higher order function `customFilter` that takes an array and a condition function. It should return a new array containing only elements that satisfy the condition.

**Example:**
```javascript
customFilter([1, 2, 3, 4, 5, 6], function(num) {
  return num > 3;
});
// Should return [4, 5, 6]
```

---

### Question 9: Function Returning Function
Write a function `multiplier` that takes a number as an argument and returns a new function. The returned function should multiply its argument by the original number.

**Example:**
```javascript
const multiplyBy5 = multiplier(5);
multiplyBy5(3);  // Should return 15
multiplyBy5(10); // Should return 50

const multiplyBy10 = multiplier(10);
multiplyBy10(3);  // Should return 30
```

---

### Question 10: Nested Functions
Create a function `outerFunction` that contains an inner function called `innerFunction`. The outer function should take a parameter `x`, and the inner function should take a parameter `y`. The inner function should return the sum of `x` and `y`. Return the inner function from the outer function.

**Example:**
```javascript
const addFive = outerFunction(5);
addFive(3);   // Should return 8
addFive(10);  // Should return 15
```

---

### Question 11: IIFE (Immediately Invoked Function Expression)
Write an IIFE that takes a name as a parameter and immediately logs "Welcome, [name]!" to the console.

---

### Question 12: Function with Conditional Logic
Create a function `checkEligibility` that takes an `age` parameter and returns:
- "Minor" if age is less than 18
- "Adult" if age is between 18 and 65 (inclusive)
- "Senior" if age is greater than 65

**Example:**
```javascript
checkEligibility(15);  // Should return "Minor"
checkEligibility(30);  // Should return "Adult"
checkEligibility(70);  // Should return "Senior"
```

---

### Question 13: Recursion - Factorial
Write a recursive function `factorial` that calculates the factorial of a given number.

**Example:**
```javascript
factorial(5);  // Should return 120 (5 * 4 * 3 * 2 * 1)
factorial(3);  // Should return 6 (3 * 2 * 1)
factorial(0);  // Should return 1
```

**Note:** Remember to include a base condition!

---

### Question 14: Recursion - Countdown
Write a recursive function `countdown` that takes a number and logs all numbers from that number down to 1, then logs "Done!".

**Example:**
```javascript
countdown(5);
// Should log:
// 5
// 4
// 3
// 2
// 1
// Done!
```

---

### Question 15: Recursion - Sum of Array
Write a recursive function `sumArray` that takes an array of numbers and returns the sum of all elements.

**Example:**
```javascript
sumArray([1, 2, 3, 4, 5]);  // Should return 15
sumArray([10, 20, 30]);     // Should return 60
sumArray([5]);              // Should return 5
sumArray([]);               // Should return 0
```

**Hint:** Use array methods like `slice()` to reduce the array in each recursive call.

---

### Question 16: Multiple Callbacks
Write a function `calculator` that takes three parameters:
- `num1` (number)
- `num2` (number)
- `operation` (callback function)

The function should return the result of applying the operation to the two numbers.

**Example:**
```javascript
calculator(10, 5, function(a, b) { return a + b; });  // Should return 15
calculator(10, 5, function(a, b) { return a - b; });  // Should return 5
calculator(10, 5, function(a, b) { return a * b; });  // Should return 50
calculator(10, 5, function(a, b) { return a / b; });  // Should return 2
```

---

### Question 17: Function Composition
Create two functions:
1. `double` - takes a number and returns it doubled
2. `addTen` - takes a number and adds 10 to it

Then create a third function `compose` that takes a number, doubles it, and then adds 10.

**Example:**
```javascript
compose(5);   // Should return 20 (5 * 2 + 10)
compose(10);  // Should return 30 (10 * 2 + 10)
```

---

### Question 18: Array Manipulation with Callbacks
Write a function `transformArray` that takes an array of numbers and returns a new array where:
- Even numbers are doubled
- Odd numbers are tripled

Use a callback function inside your implementation.

**Example:**
```javascript
transformArray([1, 2, 3, 4, 5]);
// Should return [3, 4, 9, 8, 15]
// Explanation: 1*3=3, 2*2=4, 3*3=9, 4*2=8, 5*3=15
```

---

### Question 19: Recursive String Reversal
Write a recursive function `reverseString` that takes a string and returns it reversed.

**Example:**
```javascript
reverseString("hello");     // Should return "olleh"
reverseString("JavaScript"); // Should return "tpircSavaJ"
reverseString("a");         // Should return "a"
```

**Hint:** Use string methods like `charAt()`, `substring()`, or `slice()`.

---

### Question 20: Advanced - Function Timer
Create a function `timedFunction` that takes two parameters:
- `func` (a callback function)
- `delay` (a number representing seconds)

The `timedFunction` should return a message saying the function will execute after the specified delay, then execute the function.

**Example:**
```javascript
timedFunction(function() {
  console.log("This function executed!");
}, 3);

// Should immediately return: "Function will execute after 3 seconds"
// Then after 3 seconds, log: "This function executed!"
```

**Note:** Use `setTimeout()` for this question (research if needed).

---

## Bonus Challenge 🎯

### Bonus Question: Fibonacci with Recursion
Write a recursive function `fibonacci` that returns the nth number in the Fibonacci sequence.

The Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34...
(Each number is the sum of the previous two)

**Example:**
```javascript
fibonacci(0);   // Should return 0
fibonacci(1);   // Should return 1
fibonacci(2);   // Should return 1
fibonacci(5);   // Should return 5
fibonacci(10);  // Should return 55
```

---

## Submission Guidelines

1. Create a separate JavaScript file for your solutions
2. Test each function with the provided examples
3. Add additional test cases for edge cases
4. Document any assumptions you make
5. Share your completed assignment on Discord

---

## Tips for Success

✅ Read each question carefully
✅ Start with easier questions first
✅ Test your code with multiple inputs
✅ Use `console.log()` to debug
✅ Don't be afraid to research concepts
✅ Take breaks if you're stuck
✅ Review the notes before starting

---

## Evaluation Criteria

Your solutions will be evaluated based on:
- **Correctness**: Does it produce the right output?
- **Code Quality**: Is it clean and readable?
- **Best Practices**: Does it follow JavaScript conventions?
- **Edge Cases**: Does it handle unusual inputs?
- **Comments**: Is the logic explained where necessary?

---

**Good luck! Remember, the goal is to learn, not to rush through. Take your time and understand each concept.**

---

## Self-Assessment Checklist

After completing the assignment, ask yourself:

- [ ] Can I explain what each function does?
- [ ] Do I understand when to use arrow functions vs regular functions?
- [ ] Can I identify pure vs impure functions?
- [ ] Do I understand how callbacks work?
- [ ] Can I trace the call stack for recursive functions?
- [ ] Do I know when to use rest parameters?
- [ ] Can I explain what IIFE is and when to use it?
- [ ] Do I understand function scope?

If you answered "no" to any of these, review the corresponding notes section before moving forward.

---

**End of Assignment**