# Mod 1 Assessment - Short Response Section

Write your responses directly in this file. Follow markdown formatting guidelines.

---

## Section 1: Short Response

### Question 1
The error is caused by trying to access a variable outside its block scope. Using (let) inside (if/else) limits the variable to those blocks only. Declaring the variable before the conditional and assigning inside fixes the scope problem.

### Question 2
It logs Michael Jordan.
(bestPlayer) is an object with a property (name) set to "Lebron James"
(theGOAT) is assigned to (bestPlayer)
When you do bestPlayer.name = "Michael Jordan";, you’re mutating the original object. Since theGOAT points to the same object, its .name property reflects this change too.
So in conclusion console.log(theGOAT.name) outputs "Michael Jordan", the updated value.

### Question 3
It logs; Paul is the hardest working person in the room.
Laisha is also the hardest working person in the room.

First log (shoutOut()):
Inside the function shoutOut, there's a new local variable named theHustler declared with const and assigned "Paul".
This local variable shadows the outer theHustler variable ('Laisha').
When console.log runs inside shoutOut, it uses the local theHustler, so it logs "Paul is the hardest working person in the room."

Second log (outside the function):
This one is outside the shoutOut function, so it refers to the outer/global theHustler which was declared as 'Laisha'.
So it logs "Laisha is also the hardest working person in the room."

### Question 4
Rest parameters allow a function to accept an indefinite number of arguments as an array. Instead of defining a fixed number of parameters, rest parameters give flexibility to work with any amount of inputs without explicitly passing an array. This is especially useful when you don't know in advance how many arguments will be supplied or when you want to gather all remaining arguments into one variable for processing.
How to Use Rest Parameters
To turn a parameter into a rest parameter, you use three dots ... before the parameter name in the function definition. This syntax tells JavaScript to collect all remaining arguments into an array.

function sum(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

console.log(sum(1, 2, 10));            // 13
console.log(sum(5));                   // 5
console.log(sum(100, 200, 800, 1, 1, 1)); // 1103


### Question 5
Scope refers to the area or context in a program where a variable or function is accessible. In other words, it determines where you can use or "see" a variable in your code.

Here is an analogy example;
You can think of scope like rooms in a house. A variable declared inside a room (scope) is only available inside that room. If you try to use it outside that room, you won’t be able to find it.+ short code snippet;
function greet() {
  let message = "Hello from inside the function!";
  console.log(message);
}

greet();           // Prints: Hello from inside the function!
console.log(message); // Error: message is not defined

### Question 6
Modules are separate files or pieces of code that contain functions, variables, or classes you want to use in different parts of your program. Instead of writing all your code in one big file, you can split it into smaller, organized files called modules.

In mathUtils.js, you define two functions, add and multiply.
We use module.exports to export these functions as an object, making them available outside this file.
In app.js, we use require('./mathUtils') to import the exported functions.
Then you can call mathUtils.add and mathUtils.multiply to use the functions defined in mathUtils.js.

Example; // mathUtils.js
function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = { add, multiply };

### Question 7
fruits will remain unchanged:
['apple', 'banana', 'cherry', 'date']
fruitsMinusOne will be a new array with the last item removed:
['apple', 'banana', 'cherry']

Why is is necessary to make a copy of the array in order to keep the function pure? The function receives an input array arr.
If we mutate (change) this input array directly—like calling pop() on it—we affect the original array outside the function. This is called a side effect.
To keep the function pure (no side effects, same output for same input), we create a copy of the array first (using the spread operator [...]).
We then mutate the copy (arrCopy), not the original. This way, the original arr stays unchanged.

Why do we want to avoid mutating the input array itself? Why keep functions pure? Based on my research; Predictability: Pure functions always return the same result for the same inputs, making code easier to understand and debug.

Avoid bugs: Mutating shared data can cause unexpected changes elsewhere in the program, leading to bugs that are hard to trace.

Immutability: Treating data as immutable helps manage state changes clearly, especially in complex applications or when using libraries/frameworks that rely on it (like React).

Testing: Pure functions are easier to test because they don’t depend on or alter external state.

### Question 8
I would use an object to represent a single item.
An object can hold multiple related pieces of information about the item — for example: product ID, name, price, and quantity.
Using an object makes it easy to access or update specific details about each item. Why? An object can hold multiple related pieces of information about the item — for example: product ID, name, price, and quantity.
Using an object makes it easy to access or update specific details about each item.


What data type(s) would you use to represent the entire shopping cart?
I would use an array to hold all the item objects. Why? An array maintains an ordered collection of items.
It’s easy to add, remove, or loop through items in an array.
Arrays naturally fit when you want to keep a list of multiple things (in this case, multiple cart items)

A hard-coded example of a `shoppingCart` with multiple items
const shoppingCart = [
  {
    id: 'sku123',
    name: 'Wireless Mouse',
    price: 25.99,
    quantity: 2,
  },
  {
    id: 'sku456',
    name: 'Bluetooth Headphones',
    price: 59.99,
    quantity: 1,
  },
  {
    id: 'sku789',
    name: 'USB-C Cable',
    price: 9.99,
    quantity: 3,
  },
];
Explanation; Each object represents one unique product in the cart, with relevant details like price and quantity.
The array holds all these item objects, making it easy to manage the full shopping cart.



