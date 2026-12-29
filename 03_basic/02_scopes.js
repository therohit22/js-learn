// JavaScript has 3 main types of scope:
// 1. Global Scope
// 2. Function Scope
// 3. Block Scope


let x = 10;

function test() {
    let x = 20;

    if (true) {
        let x = 30;
        console.log(x);
    }

    console.log(x);
}

test();

// console.log(x);

// Quick Revision Notes
// - Global Scope: Accessible throughout the program.
// - Function Scope: Accessible only inside the function.
// - Block Scope: Accessible only inside {}.
// - var → Function scoped.
// - let → Block scoped.
// - const → Block scoped.
// - Inner scope can access variables from outer scope. This is called the Scope Chain





function one(){
    const userName = "Rohit kumar"
    
    function two(){
        const website = "youtube"
        console.log(userName);
    }
    // console.log(website);
    two()
    
}

one()