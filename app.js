/**
 * Exercise 1
Create a variable called age and store your age.
Print it to the console.
 */

let age = 42;
console.log(age);

/**
 * Exercise 2
Create a variable called city.
Change its value and print it again. 
*/

let city = "Madrid";
city = "Valencia";
console.log(city);

/**
 * Exercise 3
Create a variable called isStudent and store true or false.
Print it.
*/

let isStudent = true;
console.log(isStudent);

/**
 * Exercise 4
Create a variable number.
If it is greater than 0, print "Positive".
Otherwise, print "Negative".
 */

let number = 2;
if (number > 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}

/**
 * Exercise 5
Create a variable temperature.
If it is greater than 30, print "Hot".
Else print "Normal".
*/

let temperature = 5;
if (temperature >= 30) {
    console.log("Hot");
} else {
    console.log("Normal");
}

/**
 * Exercise 6
Use a loop to print numbers from 1 to 5.
 */

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

/**
 * Exercise 7
Use a loop to print your name 3 times.
 */

for (let i = 1; i <= 3; i++) {
    console.log("Abel");
}

/**
 * Exercise 8
Create a function called greet that prints "Hello".
 */

function greet() {
    console.log("Hello");
}
greet();

/**
 * Exercise 9
Create a function that receives a name and prints "Hello NAME".
 */

function greetStudent(NAME) {
    console.log(`Hello ${NAME}`);
}
greetStudent("Jonathan");

/**
 * Exercise 10
Create a function that receives a number and prints whether it is positive or negative.
 */

function validateScore(score) {
    if (score > 0) {
        console.log("Positive");
    } else {
        console.log("Negative");
    }
}
validateScore(-1);