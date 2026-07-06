/*
const timerId = setTimeout(() => {
    console.log("Hello after 2 seconds");
}, 2000);

clearInterval(timerId);

const timerId_Two = setInterval(() => {
    console.log("Hello after every 2 seconds");
}, 2000);

//clearInterval(timerId_Two);


setTimeout(() => {
    clearInterval(timerId_Two)
}, 4000);

*/

const data = { name: "John", age: 30 };

function fetchData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(data);
        }, 2000);
    })
}

fetchData().then(
    data => {
        console.log("Data: ", data);
    }).catch(err => {
        console.log("Error: ", err);
    })

