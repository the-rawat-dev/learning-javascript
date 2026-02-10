# JavaScript Functions - Day 6 Notes

## Table of Contents
1. [What is a Function](#what-is-a-function)
2. [Defining a Function](#defining-a-function)
3. [Invoking a Function](#invoking-a-function)
4. [Function as Expression](#function-as-expression)
5. [Parameters and Arguments](#parameters-and-arguments)
6. [Return Statement](#return-statement)
7. [Default Parameters](#default-parameters)
8. [Rest Parameters](#rest-parameters)
9. [Nested Functions](#nested-functions)
10. [Callback Functions](#callback-functions)
11. [Pure Functions](#pure-functions)
12. [Higher Order Functions (HOF)](#higher-order-functions)
13. [Arrow Functions](#arrow-functions)
14. [IIFE (Immediately Invoked Function Expression)](#iife)
15. [Call Stack](#call-stack)
16. [Recursion](#recursion)

---

## What is a Function

### Definition
A function is a methodology in programming that saves you from repetitive tasks. Instead of writing the same lines of code multiple times, you create a function once and reuse it wherever needed.

### Key Benefits
- **Reusability**: Write once, use multiple times
- **Less Code**: Reduces time and effort
- **Maintainability**: Changes need to be made in only one place

### Mathematical Definition
Function maps input to output (covered later in parameters/arguments section)

### Visual Example
**Before (Repetitive Code):**
```javascript
// Same code repeated
console.log("Hello");
console.log("World");
console.log("!");

// Same code repeated again
console.log("Hello");
console.log("World");
console.log("!");

// Same code repeated again
console.log("Hello");
console.log("World");
console.log("!");
```

**After (Using Function):**
```javascript
function fun() {
  console.log("Hello");
  console.log("World");
  console.log("!");
}

fun(); // Call function
fun(); // Call function
fun(); // Call function
```

---

## Defining a Function

### Syntax
```javascript
function functionName() {
  // Function body
}
```

### Components
1. **`function`** keyword
2. **Function name** (use meaningful, use-case based names)
3. **Parentheses** `()`
4. **Curly braces** `{}` (function body)

### Example
```javascript
function printThis() {
  console.log("printing a message");
}
```

### Important Notes
- Function **definition/declaration** doesn't execute the function
- Similar to declaring a variable but not using it yet
- Both "function definition" and "function declaration" mean the same thing

---

## Invoking a Function

### Calling a Function
To execute a function, use the function name followed by parentheses:

```javascript
function printThis() {
  console.log("printing a message");
}

printThis(); // Output: printing a message
```

### Terminology
- **Call** or **Invoke** a function (both terms are interchangeable)
- Syntax: `functionName()`
- Without `function` keyword before it = function call/invocation

---

## Function as Expression

### Concept
Functions can be assigned as values to variables (functions are non-primitive data types)

### Syntax
```javascript
let printMe = function() {
  console.log("printing");
};
```

### Explanation
- The function is assigned as a **value** to the variable `printMe`
- This is called **Function as Expression**
- The function has no name (anonymous function when used this way)

### Calling Function Expression
```javascript
// View the function
console.log(printMe); // Output: [Function: printMe]

// Execute the function
printMe(); // Output: printing
```

### Comparison
```javascript
// Traditional way
function printThis() {
  console.log("message");
}
printThis();

// Function as expression
let printMe = function() {
  console.log("message");
};
printMe();
```

Both achieve the same result, but the second assigns the function as a value to a variable.

---

## Parameters and Arguments

### Mathematical Definition Revisited
Functions map input to output - they take inputs, perform calculations, and produce outputs.

### Parameters
**Placeholders** or **variables** passed as input during function **definition/declaration**.

```javascript
function sum(a, b) {  // 'a' and 'b' are PARAMETERS
  const result = a + b;
  console.log(result);
}
```

### Arguments
**Actual values** passed during function **invocation/calling**.

```javascript
sum(10, 4); // '10' and '4' are ARGUMENTS
// Output: 14
```

### Key Differences
| Parameters | Arguments |
|------------|-----------|
| Used during function definition | Used during function invocation |
| Placeholders/variables | Actual values |
| Define what inputs function expects | Provide actual data to function |

### Example with Multiple Inputs
```javascript
function sum(a, b, c) {  // Three parameters
  const result = a + b + c;
  console.log(result);
}

sum(5, 10, 15); // Three arguments
// Output: 30
```

### Value Assignment
When calling `sum(10, 4)`:
- `a = 10`
- `b = 4`
- Result: `10 + 4 = 14`

---

## Return Statement

### Why Return?
Sometimes you need to use the function's result elsewhere in your program, not just log it to console.

### Without Return
```javascript
function sum(a, b) {
  const result = a + b;
  console.log(result);
}

sum(10, 4); // Output: 14
// But you can't use this result elsewhere
```

### With Return
```javascript
function sum(a, b) {
  const result = a + b;
  return result;
}

const myResult = sum(10, 4);
console.log(myResult); // Output: 14
```

### Using Return Value
```javascript
function sum(a, b) {
  return a + b;
}

function double(num) {
  return num * 2;
}

const result = sum(10, 9);     // result = 19
console.log(double(result));    // Output: 38 (19 * 2)
```

### Chaining Functions
```javascript
const result = sum(10, 9);
console.log(double(result)); // Output: 38

// Or in one line:
console.log(double(sum(10, 9))); // Output: 38
```

### ⚠️ CRITICAL: Return Statement Rules

**WRONG:**
```javascript
function sum(a, b) {
  return
  a + b;  // This will NOT work!
}
```

**CORRECT:**
```javascript
function sum(a, b) {
  return a + b;  // Keep return value on same line
}
```

### Important Notes
- Return value must be on the **same line** as `return` keyword
- Putting return value on next line returns `undefined`
- Code after `return` statement is **not executed**
- No syntax error, but function returns `undefined` if done incorrectly

---

## Default Parameters

### Problem Scenario
What happens when you call a function without passing all arguments?

```javascript
function calc(a, b) {
  return (a + b) * 2;
}

const result = calc(2); // Only passing ONE argument
console.log(result); // Output: NaN (Not a Number)
```

### Why NaN?
- `a = 2` (from argument)
- `b = undefined` (no value passed)
- `2 + undefined = NaN`
- `NaN * 2 = NaN`

### Solution: Default Parameters
```javascript
function calc(a, b = 0) {  // b defaults to 0
  return (a + b) * 2;
}

console.log(calc(2));     // Output: 4  (2 + 0) * 2
console.log(calc(2, 7));  // Output: 18 (2 + 7) * 2
```

### How It Works
- If argument is **provided**: default value is **overwritten**
- If argument is **not provided**: default value is **used**

### Multiple Default Parameters
```javascript
function calc(a = 0, b = 0) {
  return (a + b) * 2;
}

console.log(calc());      // Output: 0  (0 + 0) * 2
console.log(calc(5));     // Output: 10 (5 + 0) * 2
console.log(calc(5, 3));  // Output: 16 (5 + 3) * 2
```

### Benefits
- Makes code **fail-safe**
- Prevents unexpected `NaN` or `undefined` errors
- Provides sensible fallback values

---

## Rest Parameters

### Problem
Sometimes you don't know how many arguments will be passed at runtime.

### Traditional Limitation
```javascript
function calculateThis(x, y, u, o) {
  // Only 4 parameters defined
}

calculateThis(1, 2, 3, 4, 5, 6, 7, 8, 9);
// What about arguments 5-9?
```

### Solution: Rest Parameters
```javascript
function calculateThis(x, y, ...rest) {
  console.log(x);     // 1
  console.log(y);     // 2
  console.log(rest);  // [3, 4, 5, 6, 7, 8, 9]
}

calculateThis(1, 2, 3, 4, 5, 6, 7, 8, 9);
```

### Syntax
Use three dots (`...`) followed by parameter name:
```javascript
function funcName(param1, param2, ...rest) {
  // rest collects remaining arguments into an array
}
```

### How It Works
- First arguments map to defined parameters
- Remaining arguments collected into an **array**
- Common practice: name it `rest`

### Example Output
```javascript
function calculateThis(x, y, ...rest) {
  console.log(x, y, rest);
}

calculateThis(1, 2, 3, 4, 5, 6, 7, 8, 9);
// Output: 1 2 [3, 4, 5, 6, 7, 8, 9]
```

### ⚠️ GOLDEN RULE
**Rest parameter MUST be the LAST parameter**

**WRONG:**
```javascript
function test(...rest, x, y) {  // ERROR!
  // Rest parameter must be last
}
```

**CORRECT:**
```javascript
function test(x, y, ...rest) {  // Correct
  // Rest parameter is last
}
```

### Error if Rule Violated
```
SyntaxError: Rest parameter must be the last formal parameter
```

---

## Nested Functions

### Definition
When a function is defined inside another function.

### Terminology
- **Outer Function**: Function that contains another function
- **Inner Function**: Function defined inside another function

### Example
```javascript
function outer() {
  console.log("outer");
  
  function inner() {
    console.log("inner");
  }
  
  inner(); // Call inner function
}

outer();
// Output:
// outer
// inner
```

### Execution Flow
1. Call `outer()`
2. `outer()` logs "outer"
3. `outer()` defines `inner()`
4. `outer()` calls `inner()`
5. `inner()` logs "inner"

### ⚠️ CRITICAL RULE: Function Scope
**Inner function can ONLY be called inside outer function**

**WRONG:**
```javascript
function outer() {
  function inner() {
    console.log("inner");
  }
}

outer();
inner(); // ERROR: ReferenceError: inner is not defined
```

**Why Error?**
- `inner` is defined within `outer`'s **functional scope**
- Anything defined in function scope is **NOT accessible** outside
- This creates encapsulation and privacy

### Returning Inner Function
To make inner function accessible outside:

```javascript
function outer() {
  console.log("outer");
  
  function inner() {
    console.log("inner");
  }
  
  return inner; // Return the function (not calling it)
}

const retFunc = outer();
// Output: outer

console.log(retFunc); // Output: [Function: inner]

retFunc(); // Now we can execute inner
// Output: inner
```

### Step-by-Step Breakdown
```javascript
function outer() {
  function inner() {
    console.log("inner");
  }
  return inner;
}

const retFunc = outer();  // outer returns inner function
retFunc();                // Execute the returned inner function
// Output: inner
```

### Importance for Closures
This concept is **fundamental** for understanding:
- **Closures** (covered in later sessions)
- **Scope** (covered in later sessions)
- Advanced JavaScript patterns

### Key Takeaways
1. Inner functions have access to outer function variables
2. Inner functions can't be called outside without being returned
3. Returning functions enables powerful programming patterns
4. This is the foundation for closures

---

## Callback Functions

### Definition
A function passed as an **argument** to another function, which can be called at a later time based on conditions.

### Basic Example
```javascript
function foo(func) {
  console.log("foo");
  func(); // Execute the callback function
}

foo(function() {
  console.log("buzz");
});
// Output:
// foo
// buzz
```

### Understanding the Flow
1. `foo` is called with an **anonymous function** as argument
2. This anonymous function is assigned to parameter `func`
3. Inside `foo`, we first log "foo"
4. Then we execute `func()` which logs "buzz"

### Anonymous Functions
**Function without a name:**
```javascript
function() {
  console.log("I have no name");
}
```

**Why use anonymous functions?**
- When you don't need to call the function by name later
- Often used for one-time operations or callbacks
- Passed directly as arguments

### Named Function Callback
```javascript
function foo(func) {
  console.log("foo");
  func();
}

const buzz = function() {
  console.log("buzz");
};

foo(buzz); // Pass named function
// Output:
// foo
// buzz
```

### Callback with Conditions
```javascript
function foo(func) {
  const toCallBuzz = true;
  
  console.log("foo");
  
  if (toCallBuzz) {
    func(); // Callback only executed if condition is true
  }
}

foo(function() {
  console.log("buzz");
});
// Output:
// foo
// buzz
```

### Conditional Callback Example
```javascript
function foo(func) {
  const toCallBuzz = false; // Changed to false
  
  console.log("foo");
  
  if (toCallBuzz) {
    func();
  }
}

foo(function() {
  console.log("buzz");
});
// Output:
// foo
// (buzz is NOT printed because condition is false)
```

### Callback Function Equivalence
These are equivalent:
```javascript
// Option 1: Anonymous function as argument
foo(function() {
  console.log("buzz");
});

// Option 2: Function expression
const func = function() {
  console.log("buzz");
};
foo(func);
```

### Interview Question
**"Who calls the callback function?"**

**Answer:** The callback function is called **inside the function** where it's passed as an argument, typically based on business logic or conditions.

### Real-World Usage
- Event handlers
- Asynchronous operations
- Array methods (map, filter, forEach)
- Timers (setTimeout, setInterval)
- Will be covered more in **Asynchronous JavaScript** module

### Key Points
- Callback = function passed as argument
- Can be anonymous or named
- Executed based on conditions/logic
- Foundation for asynchronous programming
- More details coming in **Callback Hell** topic

---

## Pure Functions

### Definition
A **pure function** always returns the same output for the same input.

### Characteristics
1. **Predictable**: Same input → Same output
2. **No side effects**: Doesn't depend on or modify external state
3. **Deterministic**: Reliable and testable

### Pure Function Example
```javascript
function greeting(name) {
  return "hello " + name;
}

console.log(greeting("TapasScript")); // hello TapasScript
console.log(greeting("TapasScript")); // hello TapasScript
console.log(greeting("TapasScript")); // hello TapasScript
console.log(greeting("TapasScript")); // hello TapasScript
console.log(greeting("TapasScript")); // hello TapasScript
```

**Analysis:**
- Same input: "TapasScript"
- Same output: "hello TapasScript" (every single time)
- ✅ This is a **PURE FUNCTION**

### Impure Function Example
```javascript
let greetingMessage = "hello";

function greeting(name) {
  return greetingMessage + " " + name;
}

console.log(greeting("TapasScript")); // hello TapasScript
console.log(greeting("TapasScript")); // hello TapasScript
```

**Looks pure so far... but:**

```javascript
let greetingMessage = "hello";

function greeting(name) {
  return greetingMessage + " " + name;
}

console.log(greeting("TapasScript")); // hello TapasScript
console.log(greeting("TapasScript")); // hello TapasScript

greetingMessage = "hola";

console.log(greeting("TapasScript")); // hola TapasScript
console.log(greeting("TapasScript")); // hola TapasScript

greetingMessage = "namaste";

console.log(greeting("TapasScript")); // namaste TapasScript
```

**Analysis:**
- Same input: "TapasScript"
- Different outputs: "hello TapasScript", "hola TapasScript", "namaste TapasScript"
- ❌ This is an **IMPURE FUNCTION**

### Side Effects
**Side effect** = External factor outside function's control that influences its output

In the impure example:
- `greetingMessage` is **outside** the function
- Function depends on this external variable
- Changing external variable changes function output
- This external dependency = **side effect**

### Benefits of Pure Functions
1. **Predictability**: Always know what to expect
2. **Easy to debug**: No hidden dependencies
3. **Easy to test**: No setup/teardown needed
4. **No surprises**: Behavior is consistent

### Real-World Considerations
- **Ideal**: Make functions as pure as possible
- **Reality**: Complete purity is often impossible
- **Examples of necessary side effects**:
  - API calls (response varies)
  - Database queries
  - File I/O operations
  - User input

### Best Practice
Break large functions into smaller functions where:
- Some functions are **pure** (for core logic)
- Some functions handle **side effects** (for external interactions)

This approach provides:
- Cleaner code
- Better testability
- Easier maintenance
- More predictable behavior

### Component-Driven Architecture
Pure functions are **essential** for:
- React components
- Functional programming
- Component-driven development
- Modern JavaScript frameworks

---

## Higher Order Functions

### Definition
A **Higher Order Function (HOF)** is a function that:
1. Takes another function as a parameter/argument, **OR**
2. Returns a function from it

### Difference from Callback
- **Callback**: Function passed as argument AND executed later
- **HOF**: Function that takes function as argument OR returns function (broader concept)

### Type 1: Function Taking Another Function
```javascript
function getCamera(camera) {
  camera(); // Execute the function passed
}

getCamera(function() {
  console.log("Sony");
});
// Output: Sony
```

**Explanation:**
- `getCamera` takes a function as parameter
- The anonymous function is passed as argument
- Inside `getCamera`, the function is executed
- ✅ This makes `getCamera` a **Higher Order Function**

### Type 2: Function Returning Another Function
```javascript
function returnFunc() {
  return function() {
    console.log("hello");
  };
}

const rFun = returnFunc();
rFun();
// Output: hello
```

**Step-by-step:**
```javascript
function returnFunc() {
  return function() {
    console.log("hello");
  };
}

// Step 1: Call returnFunc, get returned function
const rFun = returnFunc();

// Step 2: Execute the returned function
rFun();
// Output: hello
```

### Why Use Higher Order Functions?

#### Creating Wrappers
HOFs are useful for creating **wrapper functions** that:
- Add functionality around existing code
- Provide reusable patterns
- Enable composition and modularity

### Comparison Table
| Feature | Callback | Higher Order Function |
|---------|----------|----------------------|
| Takes function as argument | ✅ Yes | ✅ Yes (optional) |
| Returns function | ❌ No | ✅ Yes (optional) |
| Executes passed function | ✅ Yes (based on condition) | ⚠️ Maybe |
| Primary purpose | Deferred execution | Function composition/wrapping |

### Real-World Examples
```javascript
// Array methods are HOFs
[1, 2, 3].map(function(num) {
  return num * 2;
}); // [2, 4, 6]

// setTimeout is a HOF
setTimeout(function() {
  console.log("Delayed");
}, 1000);

// Event listeners use HOFs
button.addEventListener('click', function() {
  console.log("Clicked");
});
```

### Key Benefits
1. **Code Reusability**: Wrap common patterns
2. **Abstraction**: Hide complexity
3. **Composition**: Combine simple functions
4. **Flexibility**: Customize behavior dynamically

---

## Arrow Functions

### Introduction
Arrow functions (also called **fat arrow functions**) provide a shorter syntax for writing functions, introduced in modern JavaScript (ES6).

### Traditional Function Syntax
```javascript
function greetMe() {
  console.log("hello");
}

greetMe(); // Output: hello
```

### Traditional Function Expression
```javascript
const greetMe = function() {
  console.log("hello");
};

greetMe(); // Output: hello
```

### Arrow Function Syntax
```javascript
const greetMe = () => {
  console.log("hello");
};

greetMe(); // Output: hello
```

### Syntax Breakdown
**Traditional:**
```
const greetMe = function() { ... }
```

**Arrow:**
```
const greetMe = () => { ... }
```

Changes:
1. Remove `function` keyword
2. Add arrow (`=>`) between `()` and `{}`
3. Arrow = equals sign (`=`) + greater than (`>`)

### Single Statement - Simplified Syntax
If function body has **only one statement**, you can omit curly braces:

```javascript
const greetMe = () => console.log("hello");

greetMe(); // Output: hello
```

### Arrow Function with Parameters
```javascript
const greetMe = (greetingMessage) => {
  console.log(greetingMessage);
};

greetMe("hola"); // Output: hola
```

**Single statement version:**
```javascript
const greetMe = (greetingMessage) => console.log(greetingMessage);

greetMe("hola"); // Output: hola
```

### Returning Values
**With explicit return:**
```javascript
const greetMe = (greetingMessage) => {
  return greetingMessage + " great";
};

console.log(greetMe("hola")); // Output: hola great
```

**Implicit return (single statement):**
```javascript
const greetMe = (greetingMessage) => greetingMessage + " great";

console.log(greetMe("hola")); // Output: hola great
```

### Single Statement Return Rules
✅ **Can omit:**
- Curly braces `{}`
- `return` keyword

```javascript
// These are equivalent:
const add1 = (a, b) => { return a + b; };
const add2 = (a, b) => a + b;
```

### Multiple Statements - Must Use Braces
```javascript
const greetMe = (greetingMessage) => {
  const result = greetingMessage + " great";
  console.log("Processing...");
  return result;
};

console.log(greetMe("hola"));
// Output:
// Processing...
// hola great
```

### Syntax Summary

| Scenario | Syntax |
|----------|--------|
| Multiple statements | `() => { statement1; statement2; return value; }` |
| Single statement (return) | `() => value` (no braces, no return) |
| Single statement (no return) | `() => console.log("hi")` |
| With parameters | `(param1, param2) => { ... }` |
| Single parameter | Can omit parentheses: `param => { ... }` |

### Important Note About `this`
Arrow functions behave differently with the `this` keyword compared to regular functions.
- **NOT covered in this session**
- Will be covered in **Module 2** with dedicated session on `this` keyword
- Important for understanding context binding

### When to Use Arrow Functions
✅ **Good for:**
- Short, simple functions
- Callbacks
- Array methods (map, filter, reduce)
- When you don't need `this` binding

❌ **Avoid for:**
- Methods in objects (when you need `this`)
- Constructor functions
- Functions needing `arguments` object

---

## IIFE

### Full Form
**IIFE** = **Immediately Invoked Function Expression**

### What is IIFE?
A function that is **executed immediately** after it's created, without being called explicitly.

### Prerequisites
Concepts needed to understand IIFE:
1. **Group Operator**: `()` - already learned
2. **Anonymous Functions**: Functions without names

### Problem with Anonymous Function
```javascript
function() {
  console.log("iife");
}();
```

**Error:**
```
SyntaxError: Function statement requires a function name
```

### Solution: Group Operator
Wrap the function in parentheses `()`:

```javascript
(function() {
  console.log("iife");
})();
// Output: iife
```

### IIFE Syntax Breakdown
```javascript
(function() {
  // Function body
})();
```

**Parts:**
1. `(function() { ... })` - Function wrapped in group operator
2. `()` - Immediately invokes the function

### How It Works
```javascript
// Step 1: Function definition wrapped in ()
(function() {
  console.log("iife");
})

// Step 2: Add () to invoke immediately
(function() {
  console.log("iife");
})();
```

### Key Characteristics
✅ **Executed immediately** after declaration
✅ **No explicit call** needed
✅ **No name** required
✅ **Runs once** automatically

### IIFE with Parameters
```javascript
(function(count) {
  console.log("iife", count);
})(1);
// Output: iife 1
```

**Explanation:**
- Parameter: `count`
- Argument: `1` (passed in final `()`)

### Multiple Parameters
```javascript
(function(message, count) {
  console.log(message, count);
})("Hello", 42);
// Output: Hello 42
```

### When to Use IIFE

#### 1. Plugin Development
```javascript
(function() {
  // Plugin code here
  // Executes as soon as script loads
  console.log("Plugin initialized");
})();
```

#### 2. Avoiding Global Scope Pollution
```javascript
(function() {
  // Variables here are private
  const privateVar = "secret";
  console.log(privateVar);
})();

// privateVar is not accessible here
```

#### 3. Async Script Loading
```html
<script src="plugin.js" async></script>
```

When loaded with `async`:
- Script doesn't block DOM rendering
- IIFE inside runs immediately when loaded
- Perfect for independent modules

### Real-World Use Cases
1. **Chat widgets** - Load and initialize immediately
2. **Analytics scripts** - Start tracking right away
3. **Plugins** - Self-contained, auto-executing code
4. **Module patterns** - Create private scope

### IIFE vs Regular Function

**Regular Function:**
```javascript
function setup() {
  console.log("Setting up...");
}
setup(); // Must call explicitly
```

**IIFE:**
```javascript
(function() {
  console.log("Setting up...");
})(); // Executes automatically
```

### Advantages
✅ **Immediate execution** - No manual call needed
✅ **Encapsulation** - Creates private scope
✅ **No global pollution** - Variables stay inside
✅ **Self-contained** - Doesn't interfere with other code

### Modern Alternative
In modern JavaScript, modules provide similar benefits:
```javascript
// module.js
const privateVar = "secret";
export const publicFunc = () => { ... };
```

But IIFE is still useful for:
- Legacy code
- Browser scripts
- Quick isolation
- Plugins

---

## Call Stack

### Introduction
The **call stack** is a fundamental concept that will be covered in depth in:
1. **Execution Context** (next module)
2. **Event Loop** (later sessions)

This section provides a high-level introduction.

### What is Call Stack?

When functions execute, JavaScript engine maintains a **data structure** to track execution. This data structure is a **stack**.

### Stack Characteristics
- **LIFO**: Last In, First Out
- Functions are **pushed** onto stack when called
- Functions are **popped** off stack when execution completes

### Visual Representation
```
┌─────────┐
│   F3    │ ← Last in (top of stack)
├─────────┤
│   F2    │
├─────────┤
│   F1    │ ← First in (bottom)
└─────────┘
```

### Execution Flow
1. F1 called → F1 **pushed** to stack
2. F1 calls F2 → F2 **pushed** to stack
3. F2 calls F3 → F3 **pushed** to stack
4. F3 completes → F3 **popped** from stack
5. F2 completes → F2 **popped** from stack
6. F1 completes → F1 **popped** from stack
7. Stack is **empty** → Wait for next function

### Alternative Name
**Function Execution Stack** = **Call Stack** (same thing)

---

## Example 1: Independent Function Calls

### Code
```javascript
function f1() {
  console.log("f1 start");
  console.log("f1 end");
}

function f2() {
  console.log("f2 start");
  console.log("f2 end");
}

function f3() {
  console.log("f3 start");
  console.log("f3 end");
}

// Independent calls
f1();
f2();
f3();
```

### Call Stack Visualization

**Step 1: f1() called**
```
┌─────────┐
│   f1    │ ← Executing
└─────────┘
```

**Step 2: f1() completes**
```
┌─────────┐
│ (empty) │
└─────────┘
```

**Step 3: f2() called**
```
┌─────────┐
│   f2    │ ← Executing
└─────────┘
```

**Step 4: f2() completes**
```
┌─────────┐
│ (empty) │
└─────────┘
```

**Step 5: f3() called**
```
┌─────────┐
│   f3    │ ← Executing
└─────────┘
```

**Step 6: f3() completes**
```
┌─────────┐
│ (empty) │
└─────────┘
```

### Execution Order
```
Output:
f1 start
f1 end
f2 start
f2 end
f3 start
f3 end
```

---

## Example 2: Nested Function Calls

### Code
```javascript
function f1() {
  console.log("f1 start");
  console.log("f1 end");
}

function f2() {
  console.log("f2 start");
  f1(); // f2 calls f1
  console.log("f2 end");
}

function f3() {
  console.log("f3 start");
  f2(); // f3 calls f2
  console.log("f3 end");
}

// Single call triggers chain
f3();
```

### Call Stack Visualization

**Step 1: f3() called**
```
┌─────────┐
│   f3    │ ← Executing
└─────────┘
Output: f3 start
```

**Step 2: f3 calls f2()**
```
┌─────────┐
│   f2    │ ← Executing
├─────────┤
│   f3    │ ← Waiting for f2
└─────────┘
Output: f2 start
```

**Step 3: f2 calls f1()**
```
┌─────────┐
│   f1    │ ← Executing
├─────────┤
│   f2    │ ← Waiting for f1
├─────────┤
│   f3    │ ← Waiting for f2
└─────────┘
Output: f1 start
```

**Step 4: f1() completes**
```
┌─────────┐
│   f2    │ ← Resumes executing
├─────────┤
│   f3    │ ← Still waiting
└─────────┘
Output: f1 end
```

**Step 5: f2() completes**
```
┌─────────┐
│   f3    │ ← Resumes executing
└─────────┘
Output: f2 end
```

**Step 6: f3() completes**
```
┌─────────┐
│ (empty) │
└─────────┘
Output: f3 end
```

### Complete Output
```
f3 start
f2 start
f1 start
f1 end
f2 end
f3 end
```

### Key Insights

1. **Stack builds up** during nested calls
2. **Functions wait** for inner functions to complete
3. **LIFO order**: Last function called finishes first
4. **Stack unwinds** as functions complete

### Practice Recommendation
- Draw call stacks with **pen and paper**
- Try different function combinations
- Trace execution manually
- Complete practice tasks provided

### Importance for Future Learning
Understanding call stack is **crucial** for:
- **Execution Context** (Module 2)
- **Event Loop** (Later sessions)
- Debugging stack traces
- Understanding asynchronous code

---

## Recursion

### Definition
**Recursion** occurs when a function **calls itself**.

### Simple Example
```javascript
function foo() {
  foo(); // Function calling itself
}

foo();
```

### The Problem: Stack Overflow
```javascript
function foo() {
  foo();
}

foo();
```

**Error:**
```
Uncaught RangeError: Maximum call stack size exceeded
```

### Why Stack Overflow?

**Call Stack Behavior:**
```
┌─────────┐
│  foo()  │
├─────────┤
│  foo()  │
├─────────┤
│  foo()  │
├─────────┤
│  foo()  │
├─────────┤
│  foo()  │
├─────────┤
   ...
(Continues until memory limit)
```

**What Happens:**
1. `foo()` is called → Added to stack
2. `foo()` calls itself → Another `foo()` added to stack
3. Process repeats infinitely
4. Stack memory fills up
5. **Stack overflow** occurs

### Two Critical Requirements for Recursion

#### 1. Why Do You Need Recursion?
Recursion has a **performance cost** (memory usage). Use only when necessary.

#### 2. Exit Criteria (Base Condition)
MUST have a condition to **stop** the recursion.

---

## Recursion with Exit Criteria

### Example: Fetching Water
```javascript
function fetchWater(count) {
  console.log("fetching water", count);
  fetchWater(count - 1);
}

fetchWater(5);
```

**Without exit criteria:**
```
Output:
fetching water 5
fetching water 4
fetching water 3
fetching water 2
fetching water 1
fetching water 0
fetching water -1
fetching water -2
...
(Continues until stack overflow)
```

### Adding Exit Criteria
```javascript
function fetchWater(count) {
  // BASE CONDITION (Exit Criteria)
  if (count === 0) {
    console.log("no more water is left to fetch");
    return; // Exit the function
  }
  
  console.log("fetching water", count);
  fetchWater(count - 1);
}

fetchWater(5);
```

**Output:**
```
fetching water 5
fetching water 4
fetching water 3
fetching water 2
fetching water 1
no more water is left to fetch
```

### How It Works

**Step-by-step execution:**

1. `fetchWater(5)` - count = 5, not 0, logs "fetching water 5", calls `fetchWater(4)`
2. `fetchWater(4)` - count = 4, not 0, logs "fetching water 4", calls `fetchWater(3)`
3. `fetchWater(3)` - count = 3, not 0, logs "fetching water 3", calls `fetchWater(2)`
4. `fetchWater(2)` - count = 2, not 0, logs "fetching water 2", calls `fetchWater(1)`
5. `fetchWater(1)` - count = 1, not 0, logs "fetching water 1", calls `fetchWater(0)`
6. `fetchWater(0)` - count = 0, **BASE CONDITION MET**, logs "no more water...", **RETURNS** (no more recursive call)

### Call Stack During Recursion

**Building up:**
```
┌──────────────────┐
│ fetchWater(0)    │ ← Hits base condition, returns
├──────────────────┤
│ fetchWater(1)    │
├──────────────────┤
│ fetchWater(2)    │
├──────────────────┤
│ fetchWater(3)    │
├──────────────────┤
│ fetchWater(4)    │
├──────────────────┤
│ fetchWater(5)    │ ← Initial call
└──────────────────┘
```

**Unwinding after base condition:**
```
Stack empties as each function returns
```

### Key Components of Recursion

#### 1. Base Condition (Exit Criteria)
```javascript
if (count === 0) {
  // Stop recursion
  return;
}
```

**Must have:**
- Clear stopping condition
- Reachable (will eventually be true)
- Prevents infinite recursion

#### 2. Recursive Case
```javascript
fetchWater(count - 1); // Call with modified argument
```

**Must:**
- Move toward base condition
- Change the problem to smaller version
- Eventually reach base condition

#### 3. Do Work
```javascript
console.log("fetching water", count);
```

**Can be:**
- Before recursive call
- After recursive call
- Both

### Common Recursion Mistakes

❌ **No base condition:**
```javascript
function bad(n) {
  return bad(n - 1); // Will overflow
}
```

❌ **Unreachable base condition:**
```javascript
function bad(n) {
  if (n === 0) return;
  return bad(n + 1); // n keeps increasing, never reaches 0
}
```

❌ **Wrong base condition:**
```javascript
function bad(n) {
  if (n === 10) return; // What if you call bad(5)?
  return bad(n - 1);
}
```

### When to Use Recursion

✅ **Good for:**
- Tree traversal
- Factorial calculation
- Fibonacci sequence
- Directory/file system navigation
- Divide and conquer algorithms

❌ **Avoid when:**
- Simple loops work better
- Memory is constrained
- Performance is critical
- Stack depth could be very deep

### Recursion Best Practices

1. **Always define base condition first**
2. **Ensure base condition is reachable**
3. **Make problem smaller in each recursive call**
4. **Consider stack depth limits**
5. **Document recursion logic clearly**

---

## Summary of Key Concepts

### Core Function Concepts
1. **Function Definition**: Using `function` keyword
2. **Function Invocation**: Using `()` after function name
3. **Function Expression**: Assigning function to variable
4. **Parameters vs Arguments**: Placeholders vs actual values
5. **Return Statement**: Sending value back from function

### Advanced Function Concepts
6. **Default Parameters**: Fallback values for parameters
7. **Rest Parameters**: Collecting remaining arguments into array
8. **Nested Functions**: Functions inside functions
9. **Callback Functions**: Functions passed as arguments
10. **Pure Functions**: Same input → Same output

### Special Function Types
11. **Higher Order Functions**: Take/return functions
12. **Arrow Functions**: Shorter syntax with `=>`
13. **IIFE**: Immediately executing functions
14. **Recursive Functions**: Functions calling themselves

### Important Topics for Later
- **Call Stack**: Covered deeply in Execution Context session
- **Scope**: Dedicated session coming
- **Closures**: Dedicated session coming
- **`this` keyword**: Dedicated session coming
- **Hoisting**: Covered in next module

---

## Practice Recommendations

### From the Video
1. ✅ Complete all tasks in the GitHub repository
2. ✅ Practice with pen and paper for call stack
3. ✅ Try different recursion examples
4. ✅ Join Discord to discuss and share solutions
5. ✅ Post task completion links in Discord

### Additional Practice
1. Write pure vs impure function examples
2. Create HOF examples
3. Practice arrow function syntax variations
4. Build recursive solutions (factorial, fibonacci)
5. Trace call stacks manually

---

## Important Reminders

### Critical Rules to Remember
⚠️ **Return statement must be on same line**
⚠️ **Rest parameter must be last**
⚠️ **Inner functions only accessible inside outer**
⚠️ **Recursion needs base condition**
⚠️ **Pure functions = no external dependencies**

### Coming Up Next
- **Day 7**: Project using everything learned so far
- **Module 2**: Execution context, scope, hoisting, closures, `this`

---

## Resources
- GitHub Repository: Check video description
- Discord: Join for community support
- Progress Tracker: 40 Days of JavaScript
- Task Assignments: In repository under Day 06

---

**End of Notes**

*Remember: Invest time now to save thousands of hours later. Quality learning > speed!*