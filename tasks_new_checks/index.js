const numbers = [1, 2, 3, 4, 5];

const double = numbers.map(num => num * 2);
console.log(numbers);
console.log(double);



const doubleNext = numbers.map(function(num){
    return num * 2;
});

console.log(doubleNext);

//Regular function

function greet() {
    console.log("Hello world!");
}

greet();

// IIFE


(function() {
    console.log("Hello World!");
}) ();


function outerFunction() {
    let outerVar = "This is from the outside!";
    
    function innerFunction(){
        console.log(outerVar);
    }
    
    return innerFunction;
}

const closureFunction = outerFunction();
closureFunction();


function counter() {

    let count = 0;
    
    return {
        increment: function(){
            count++;
            return count;
        },
        decrement: function(){
            count--;
            return count;
        },
        displayCount: function(){
            let message = "Current count: " + count;
            return message;
        }
    }
}

const myCounter = counter();

console.log(myCounter.increment());
console.log(myCounter.displayCount());
