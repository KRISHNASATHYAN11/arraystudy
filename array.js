let array = ["hello", "world", "first", "second", "third"];

let combined = array.reduce((acc, curr) => acc + " " + curr, "krishna");
console.log(combined);


// reduceright is used when we want to print from right to left .
// normally it is printed from left t0 right (reduce).