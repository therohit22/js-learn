console.log(5 == "5"); 
// true beacuse 
// Why?
// - First value: 5 (Number)
// - Second value: "5" (String)
// - JavaScript converts the string into a number.
// - Both values become 5.


console.log(5 === "5");   // false  === is called stictly equal
// reason Their data types are different.
let a = 10;
let b = 20;

// console.log(a > b);  // false
// console.log(a < b);  // true
// console.log(a >= 10); // true
// console.log(b <= 20); // true