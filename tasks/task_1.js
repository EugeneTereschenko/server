var a = 5;
var b = 10;

const sum = (a, b) => {
  return a + b;
};

//desctructuring assignment
document.getElementById("sum").innerHTML = sum(a, b);

const user = {name: "Yevhen", age: 30};
const {name, age} = user;

document.getElementById("user").innerHTML = `Name: ${name}`;

const { name: userName} = user;

document.getElementById("user_age").innerHTML = `<br>User Name: ${userName}`;

const {role = "Guest" } = user;

document.getElementById("user_role").innerHTML = `<br>User Role: ${role} User Name: ${userName}`;

const colors = ["red", "green", "blue"];
const [firstColor, secondColor] = colors;

document.getElementById("colors").innerHTML = `First Color: ${firstColor}, Second Color: ${secondColor}`;

const [, , thirdColor] = colors;

document.getElementById("colors").innerHTML += `<br>Third Color: ${thirdColor}`;

const [first, ...restColors] = colors;

document.getElementById("colors").innerHTML += `<br>First Color: ${first}, Rest Colors: ${restColors.join(", ")}`;


function greet({name}){
    document.getElementById("filtered_name").innerHTML = `<br>Hello, ${name}!`;
}

greet({name: "Bob"});

{
  let a = 1, b = 2;

  [a, b] = [b, a];

  document.getElementById("sorted_numbers").innerHTML = `<br>After Swap: a = ${a}, b = ${b}`;
}

//The Spread Operator
const parts = ["shoulders", "knees"];
const body = ['head', ...parts, 'and', 'toes'];

document.getElementById("body").innerHTML = `<br>Body Parts: ${body.join(", ")}`;


const original = { name: "Alice", age: 25 };
const copy = { ...original };

document.getElementById("body").innerHTML += `<br>Original: ${JSON.stringify(original)}, Copy: ${JSON.stringify(copy)}`;

const prices = [10, 20, 30];
const maxPrice = Math.max(...prices);

document.getElementById("body").innerHTML += `<br>Max Price: ${maxPrice}`;


function sumOfNumbers(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

const total = sumOfNumbers(1, 2, 3, 4, 5);

document.getElementById("sum_of_numbers").innerHTML = `<br>Sum of Numbers: ${total}`;

const myData = new Promise((resolve, reject) => {
  const success = false;
  if (success) {
    resolve("Data received!");
  } else {
    reject("Error: Connection failed.");
  }
});

myData
  .then(value => document.getElementById("my_data").innerHTML = `<br>${value}`) // Logs: "Data received!"
  .catch(err => document.getElementById("my_data").innerHTML = `<br>${err}`);


async function fetchUserData() {
  try {
    const response = await fetch('https://example.com');
    const data = await response.json(); // Waits for JSON parsing
    console.log(data);
  } catch (error) {
    // Handles errors similarly to .catch()
    console.error("Fetch failed:", error);
  }
}

const getAdultEmails = (users) => {
    return users.map(user => user.email);
};

// Test Data
const users = [
    { name: 'Bob', age: 17, email: 'bob@example.com' },
    { name: 'Alice', age: 25, email: 'alice@example.com' },
    { name: 'Charlie', age: 30, email: 'charlie@example.com' }
];
document.getElementById("filtered_data").innerHTML = `<br>Adult Emails: ${getAdultEmails(users).join(", ")}`;
console.log(getAdultEmails(users));




