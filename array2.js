let array = [1, 2, 4, 5, 6, 70, 10, 50];
// greater than 80
let val = array.some((eachElement) => eachElement > 80);
console.log(val);
// one even check
let even = array.some((eachElement) => eachElement % 2 == 0);
console.log(even);
// all odd check
let odd = array.every((eachElement) => eachElement % 2 !== 0);
console.log(odd);
