const user = {
    userNmae:"Rohit kumar",
    price:999,

    welcomeMessage: function(){
        console.log(`Welcome ${this.userNmae} to our website`);
}
}
//  this is use for refering the current context;

// user.welcomeMessage()
// user.userNmae="rohan"
// user.welcomeMessage()

// console.log(this);


// function ke ander this kam nh karta hai
// function chai(){
//     let username = "Rohit kumar"
//     console.log(this.username);
    
// }
// chai()



// ARROW FUNCTION
// const addTwoNumber = (num1,num2)=>{
//     return num1+num2;

// console.log((addTwoNumber(50,20)));
 

// // implicitie form 
// const addTwoNumber = (num1,num2)=> num1+num2;

// console.log((addTwoNumber(50,20)));

// recats me use atah 
// const addTwoNumber = (num1,num2)=>(num1+num2);

// console.log((addTwoNumber(50,20)));


const username = () => ({ name: "rohit" });

console.log(username());
