// VARIABLES

// Exercise 1
let age = 23;
console.log(age);

// Exercise 2
let city = "Madrid";
city = "Barcelona";
console.log(city);

// Exercise 3
let isStudent = true;
console.log(isStudent);

// CONDITIONALS

// Exercise 4
let number = 17;

if (number > 0) {
  console.log("Positive");
} else {
  console.log("Negative");
}

// Exercise 5
let temperature = 11;

if (temperature > 30) {
  console.log("Hot");
} else {
  console.log("Normal");
}

// LOOPS

// Exercise 6
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Exercise 7
for (let i = 1; i <= 3; i++) {
  console.log("Sava");
}

// FUNCTIONS

// Exercise 8
function greet() {
  console.log("Hello");
}

greet();

// Exercise 9
function helloUser(name) {
  console.log("hello, " + name);
}

helloUser("Raul");

// Exercise 10
function score(value) {
  if (value >= 1) {
    console.log("Positive");
  } else if (value < 0) {
    console.log("Negative");
  } else {
    console.log("Zero");
  }
}

score(0);
score(3);
score(-2);
