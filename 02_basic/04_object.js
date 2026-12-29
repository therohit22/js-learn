// // In JavaScript, we commonly create objects using two approaches.
// // 1. Object Literal

// // 2. Singleton Object

// // A common way to create a singleton object in JavaScript is using the Object constructor.

// let user = new Object();
// user.name = "Rohit";
// user.age = 20;
// user.email = "rohit@gmail.com";

// // console.log(user);

// const student = {
//    email:"some@gmail.com",
//    fullName:{
//        firstName:"Rohit",
//        lastName:"Sharma"
//    }

// };

// // console.log(student.fullName.lastName);



// // COMBING TWO OR MORE OBJECTS
// const obj1 = {
//     name: "Rohit",
//     age: 20
// };

// const obj2 = {
//     branch: "CSE",
//     college: "SRM"
// };

// // TRICK TO SPREAD GLASS 
// const obj3 = {...obj1, ...obj2};

// console.log(obj3);




// Method	What it returns
// Object.keys()	Array of keys
// Object.values()	Array of values
// Object.entries()	Array of key-value pairs
// Object.fromEntries()	Object from key-value pairs

