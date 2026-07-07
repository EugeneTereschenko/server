/**
 *
 * @param number1: {Number}
 * @param number2: {Number}
 * @param number3: {Number}
 * @returns {Number}
 */
module.exports.getMin = function getMin(number1, number2, number3) {
    var temp = number1;

    if (number2 < temp) {
        temp = number2;
    }
    if (number3 < temp) {
        temp = number3;
    }

    return temp;
    // Your implementation here
    //throw new Error('Task not implemented');
};

/**
 *
 * @param x: {Number}
 * @param y: {Number}
 * @param z: {Number}
 * @returns {String}
 */
module.exports.evenOrOdd = function evenOrOdd(x, y, z) {

    if (x % 2 === 0 && y % 2 === 0 && z % 2 === 0){
        return 'even';
    } else if (x % 2 !== 0 && y % 2 !== 0 && z % 2 !== 0){
        return 'odd';
    } else {
        return "even/odd";
    }
    // Your implementation here
    //throw new Error('Task not implemented');
};

/**
 *
 * @param x: {Number}
 * @param y: {Number}
 * @param z: {Number}
 * @returns {String}
 */
module.exports.inOrOutRange = function inOrOutRange(x, y, z) {


    if (x < y && y < z){
        return "Out of range";
    } else  {
        return "In range";
    }

    // Your implementation here
    throw new Error('Task not implemented');
};
