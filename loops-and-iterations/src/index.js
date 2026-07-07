/**
 *
 * @param x: {Number}
 * @param y: {Number}
 * @param step: {Number}
 * @returns {String}
 */
module.exports.createString = function createString(x, y, step) {
    // Your implementation here
    //throw new Error("Task not implemented");
    let result = '';
    for (var i = x; i <= y; i = i + step){
        result += i + ' ';
    }

    return result.trim();
};

/**
 *
 * @param x: {Number}
 * @param y: {Number}
 * @returns {Number}
 */
module.exports.rangeSum1 = function rangeSum1(x, y) {
    // Your implementation here
    //throw new Error("Task not implemented");
    let result = '';
    let result_with_sum = '';
    let sum = 0;
    for (var n = y; n >= x; n--){
        for (var i = x; n >= i; i++){
            sum += i;
            result += i + ' ';
        }
    }
    //result_with_sum = sum + ' '
    return sum;
    //return result.trim();
};

/**
 *
 * @param x: {Number}
 * @param y: {Number}
 * @returns {Number}
 */
module.exports.rangeSum2 = function rangeSum2(x, y) {
    // Your implementation here
    //throw new Error("Task not implemented");
    let sum = 0;

    for (let i = x; i <= y; i++) {
        sum += i;
    }

    return sum;  
};

/**
 *
 * @param x: {Number}
 * @returns {String}
 */
module.exports.seriesSum = function seriesSum(x) {
    // Your implementation here
    //throw new Error("Task not implemented");
    let sum = 0;

    for (let i = 0; i < x; i++) {
        sum += 1 / Math.pow((i * 3 + 1), 2);
    }

    return sum.toFixed(2);
};

/**
 *
 * @param x: {Number}
 * @returns {Number}
 */
module.exports.countDigits = function countDigits(x) {
    // Your implementation here
    //throw new Error("Task not implemented");
    return Math.abs(x).toString().length;
    
};