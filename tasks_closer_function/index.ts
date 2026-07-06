console.log(9);

function outer(){
  let message = "Hello";
  
  function inner(){
  	console.log(message);
  }

	inner();
}

outer();


function createCounter() {

	let count = 0;
	function increment(){
		count++;
		console.log(`Count increased to ${count}`);
	}
	function getCount(){
		return count;
	}
	return {increment, getCount};
}

const counter = createCounter();

counter.increment();
counter.increment();

console.log(`The current count is ${counter.getCount()}`);

function createGame() {

	let score = 0;

	function increaseScore(points){
		score += points;
		console.log(`+${points}pts`);
	}


	function decreaseScore(points){
		score -= points;
		console.log(`-${points}pts`);
	}

	function getScore(){
		return score;
	}
	
	return {increaseScore, decreaseScore,  getScore};
}

const game = createGame();

game.increaseScore(5);
game.increaseScore(6);
game.decreaseScore(3);

console.log(`The final score is ${game.getScore()}pts`);


let a = 1;
let b = 2;

[a, b] = [b, a];


console.log(a);
console.log(b);

const colors = ["red", "green", "blue", "black", "white"];

[colors[0], colors[4]] = [colors[4], colors[0]];

console.log(colors);

const [firstColor, secondColor, thirdColor, ...extraColors] = colors;

console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColors);


function displayPerson({firstName, lastName, age, job="Unemployed"}){
	console.log(`name: ${firstName} ${lastName}`);
	console.log(`age: ${age}`);
	console.log(`job: ${job}`);
}

const person1 = {
	firstName: "Spongebob",
	lastName: "SquarePants",
	age: 30,
	job: "Fry Cook",
	}
	
const person2 = {
	firstName: "Patric",
	lastName: "Star",
	age: 34,
	}
	
	
const {firstName, lastName, age, job="Unemployed"} = person2;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);

displayPerson(person2);

