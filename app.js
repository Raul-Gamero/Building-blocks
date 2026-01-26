// Variables store information so we can use it later.
// Exercise 1
let myAge = "40";
console.log(myAge);

// Exercise 2
let city = "Bilbao";
city = "Madrid";
console.log(city);

// Exercise 3
let isStudent = true;
console.log(isStudent);

// Conditionals allow the program to make decisions. (if / else)
// Exercise 4
let number = -0.6;

if (number >0) {
    console.log("Positive");
} else {
    console.log("Negative");
}

// Exercise 5
let temperature = 34;

if (temperature >30) {
    console.log("Hot");
} else {
    console.log("Normal");
}

// Loops repeat code automatically. (for)
// Exercise 6
for (let i = 1; i <= 5; i++) {
  console.log("Number" + i);
}

// Exercise 7
let myName = "Lana";
for (let i = 1; i <= 3; i++) {
  console.log(myName + " " + i);
}

// Functions group code so we can reuse it. (function + functionName)
// Exercise 8
function greet() { // Create a function called greet that prints "Hello".
    console.log("Hello!");
}

greet(); // A function must be called to run.


// Exercise 9
function greetMe(myName) { // function receives a name.
  console.log("Have a nice day, " + myName + "!"); // function prints "Hello NAME".
}

greetMe("Svitlana"); // function called and get a name (myName)


// Exercise 10
// Create a function that receives a number and prints whether it is positive or negative.

function xNum(number) {
    if (number >0) {
    console.log("Positive");
  } else {
    console.log("Negative");
  }
}

xNum(0.4);
