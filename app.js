//EXERCISES

//#1

let age = '23';
console.log(age);

//#2

let city = 'Cataluña';
city = 'Madrid';
console.log(city);

//#3

let isStudent = true;
console.log(isStudent);

//#4

let number = -2;
if (number > 0) {
    console.log("Positive");
} else {
    console.log('Negative');
}

//#5

let temperature = 5;
if (temperature > 30) {
    console.log('Hot');
} else {
    console.log('Normal');
}

//#6

for (let i = 1; i<=5; i++) {
    console.log(i);
}

//#7

let myName = 'Benji';
for (let j=1; j<=3; j++) {
    console.log(myName);
}

//#8

function greet() {
    console.log('Hello');
}

greet();

//#9

function printName(user) {
    console.log('Hello ' + user);
}

printName(myName);

//#10

function sing(a) {
    if (a<0) {
        console.log('Negative');
    } else {
        console.log('Positive');
    }
}

sing(-2);
sing(0);
sing(2);