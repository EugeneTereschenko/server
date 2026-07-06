// callback is the function which receive an argument to another function

// it usefully  in the async  operations 
// reading a file
// network requests
// interacting with databases

hello(goodbye);
//goodbye();


function hello(callback){
	console.log("Hello!");
	callback();
}

function wait() {
	console.log("Wait!");
}

function leave(){
	console.log("Leave!");
}

function goodbye() {
	console.log("Goodbye!");
}

sum(displayConsole, 1, 2);

function sum(callback, x, y){
	let result = x+ y;
	callback(result);
}

function displayConsole(result){
	console.log(result);
}
