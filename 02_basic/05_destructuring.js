// Destructuring in JavaScript
// Destructuring is a JavaScript feature that allows us to extract values from arrays or properties from objects and store them in separate variables easily.

// Instead of accessing each value individually, we can extract multiple values in one line.

// There are two main types:
// 1. Array Destructuring
// 2. Object Destructuring


const student = {
    name: "Rohit",
    age: 20,
    branch: "CSE"
};
// without destructuring, we would access the properties like this:
// const name = student.name;
// const age = student.age;
// const branch = student.branch;


// With destructuring, we can extract the properties in one line:
const { name, age, branch } = student;

console.log(name);   // Rohit
console.log(age);    // 20
console.log(branch); // CSE