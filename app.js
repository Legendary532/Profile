// Q1. Display "Hello World" in browser console
console.log("Hello World");

// Q2. Declare two variables and display their sum
let a = 10;
let b = 20;
let sum = a + b;
console.log("Sum:", sum);

// Q3. Check whether a number is even or odd
let num = 7;
if (num % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}

// Q4. Find the largest number between two numbers
let x = 15;
let y = 25;
if (x > y) {
    console.log("Largest number is:", x);
} else {
    console.log("Largest number is:", y);
}

// Q5. Print numbers from 1 to 10 using a for loop
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Q6. Calculate factorial of a number using a loop
let n = 5;
let factorial = 1;
for (let i = 1; i <= n; i++) {
    factorial *= i;
}
console.log("Factorial:", factorial);

// Q7. Function to find the square of a number
function square(num) {
    return num * num;
}
console.log(square(4));

// Q8. Create an array and display all its elements
let fruits = ["Apple", "Banana", "Mango"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Q9. Count the length of a string
let text = "JavaScript";
console.log("Length of string:", text.length);

// Q10. Display the current date
let today = new Date();
console.log("Current Date:", today.toDateString());

// Q11. Reverse a given string
let str = "Hello";
let reversed = str.split("").reverse().join("");
console.log("Reversed string:", reversed);

// Q12. Find the sum of all elements in an array
let numbers = [10, 20, 30, 40];
let total = 0;
for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}
console.log("Sum of array elements:", total);
