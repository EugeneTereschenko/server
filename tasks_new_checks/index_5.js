const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((accumulator, currentVal) => {
    return accumulator + currentVal;
}, 0);

console.log(sum);


