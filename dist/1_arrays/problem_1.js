"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Second Largest Element (Easy)
function secondLargest(arr) {
    let largest = null;
    let secLargest = null;
    for (const n of arr) {
        if (largest === null || n > largest) {
            secLargest = largest;
            largest = n;
        }
        else if (n < largest && (secLargest === null || secLargest < n)) {
            secLargest = n;
        }
    }
    return secLargest;
}
console.log(secondLargest([3, 5, 52, 3, 23, -1]));
//# sourceMappingURL=problem_1.js.map