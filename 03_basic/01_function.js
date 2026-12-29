function myFunction(num1,num2){
     return num1 + num2;

}

let result = myFunction(5,10);
// console.log("result: ", result);


function userloggedin(username){
    return `${username} just logeed in` 

}
// console.log(userloggedin("rohit"))


    //    use of spread operrtor
function calculateCartPrize(...num1){
    return num1;

}
// console.log(calculateCartPrize(100,200,300,400,500));



const user = {
    name: "rohit",
    age: 23,
    email: "rohit@example.com"
};

function handleObject(anyobject){
        console.log(`username is ${anyobject.name} and email id is ${anyobject.email}`);
        

}
handleObject(user);