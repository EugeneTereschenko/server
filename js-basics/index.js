let name = "Mosh";

console.log(name);

let firstName = "Mosh";
let lastName = "Hamedani";
let interestRate = 0.3;
interestRate = 1;
console.log(interestRate);

//let name = 'Mosh';
let age = 30;
let isApproved = false;
//let firstName = undefined;
//let lastName = null;
let selectedColor = null;

let person = {
    name: 'Mosh',
    age: 30
};

person.name = 'John';

let selection = 'name';
person[selection] = 'Mary';

console.log(person.name);




let selectedColors = ['red', 'blue'];
selectedColors[2] = 'green';
console.log(selectedColors.length);

greet('World');
greet('John');

function greet(name) {
    console.log('Hello ' + name);
}

function square(number) {
    return number * number;
}
let number = square(2);
console.log(number);
console.log(square(2));




