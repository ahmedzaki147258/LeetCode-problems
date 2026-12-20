/**
 * @param {number} n
 * @return {number}
 */
var arrangeCoins = function(n) {
    let rows = 0;
    while(n > 0) {
        rows++;
        if (n < rows) return rows - 1;
        n -= rows;
    }
    return rows;
};