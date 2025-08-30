let array = [1, 2, 4, 5, 6, 70, 10, 50];
// find total

let total = array.reduce((acc, curr) => acc + curr, 10);
console.log(total);

// find largest

let largest = array.reduce((acc, curr) => (acc > curr ? acc : curr));
console.log(largest);

// find smallest

let smallest = array.reduce((acc, curr) => (acc < curr ? acc : curr));
console.log(smallest);

