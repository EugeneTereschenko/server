console.log(1);


setImmediate(() => {
    console.log(2);
});


setTimeout(() => {
    console.log(3);
}, 0);

const promise = new Promise((resolve) => {
    console.log(4);
    
    resolve();
});


promise.then(() => {
    console.log(5);

    process.nextTick(() => console.log(6));
    
    const promise2 = new Promise((resolve) => {
        resolve();
    });
    
    promise2.then(() => console.log(7));
});

promise.then(() => console.log(8));

process.nextTick(() => console.log(9));

console.log(10);


// closure

const createSecret = (secret) => {
    return {
        getSecret: () => secret,
        setSecret: (newSecret) => {
            secret = newSecret;
        },
    };
};

const mySecret = createSecret("My secret");
console.log(mySecret.getSecret());

mySecret.setSecret("My new secret");
console.log(mySecret.getSecret());

//Pure const add = (a, b) => a + b;

//function composition when we take two or more function and procced in the one function


//React hooks useState useEffect useContext useRef



