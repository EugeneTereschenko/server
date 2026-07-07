/**
 *
 * @param str: {String}
 * @param symbolsCount: {Number}
 * @returns {String}
 */
module.exports.backToFront = function backToFront(str, symbolsCount) {
    // Your implementation here
    //throw new Error('Task not implemented');
 
    const frontPart = str.substring(str.length - symbolsCount);
    return frontPart + str + frontPart;

};

/**
 *
 * @param z: {Number}
 * @param x: {Number}
 * @param y: {Number}
 * @returns {Number}
 */
module.exports.nearest = function nearest(z, x, y) {
    // Your implementation here
    //throw new Error('Task not implemented');
    const diffX = Math.abs(z - x);
    const diffY = Math.abs(z - y);

    if (diffX < diffY) {
        return x;
    } else {
        return y;
    }
};

/**
 *
 * @param arr: {Array}
 * @returns {Array}
 */
module.exports.removeDuplicate = function removeDuplicate(arr) {
    // Your implementation here
    //throw new Error('Task not implemented');

    let uniqueArray = [];

    for (let i = 0; i < arr.length; i++) {
        if (uniqueArray.indexOf(arr[i]) === -1) {
        uniqueArray.push(arr[i]);
        }
    }

    return uniqueArray;
};
