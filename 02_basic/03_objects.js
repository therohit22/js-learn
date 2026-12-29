// In JavaScript, an object is a collection of properties stored in key-value pairs.

// Think of a real-life student. A student has:
// - Name
// - Age
// - Branch
// - College

let student = {
    name: "Rohit",
    age: 20,
    branch: "CSE",
    college: "SRM"
};

// console.log(student);
// console.log(student.name);
// console.log(student.age);
// console.log(student.branch);
// console.log(student.college);


// 2. Accessing Object Properties
//    A dot notation 
//    B. Bracket notation




// Object Methods
// An object can also contain functions.
//  When a function is stored inside an object, it is commonly called a method

let person = {
    name: "Rohit",
    age: 20,

    greet: function() {
        console.log("Hello, I am " + this.name);
    }
};

person.greet();