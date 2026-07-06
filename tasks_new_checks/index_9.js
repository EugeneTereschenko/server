
const original = { name: "John", address: { city: "Delhi"} };
/*
const shallowCopy = Object.assign({}, original);

const shallowCopy2 = {...original};

shallowCopy2.address.city = "New city";

*/


const deepCopy = JSON.parse(JSON.stringify(original));

deepCopy.address.city = "New city";

console.log(original.address.city);

