// # JavaScript Working & Execution Context

// ## 1. How JavaScript Works
// - JavaScript is a **single-threaded** language.
// - Executes synchronous code line by line.
// - Uses asynchronous mechanisms to handle tasks like API calls, timers and events.
// - JavaScript code runs inside a JavaScript Engine.

// ## 2. JavaScript Engine
// Examples:
// - Chrome → V8
// - Node.js → V8
// - Firefox → SpiderMonkey
// - Safari → JavaScriptCore

// ### Engine Working
// 1. **Parsing:** Converts source code into AST.
// 2. **Compilation:** Uses interpretation and JIT compilation.
// 3. **Execution:** Executes generated machine code.

// ## 3. Execution Context
// An environment where JavaScript code is evaluated and executed.

// ### Types
// 1. Global Execution Context (GEC)
// 2. Function Execution Context (FEC)
// 3. Eval Execution Context

// ## 4. Global Execution Context (GEC)
// - Created when JavaScript program starts.
// - Created only once per realm.
// - In browser, `this` generally refers to `window`.
// - In Node.js, top-level `this` in CommonJS is `module.exports`.

// ### Two Phases

// **A. Memory Creation Phase**
// - Memory/environment setup happens.
// - `var` → initialized with `undefined`.
// - `let` / `const` → uninitialized (Temporal Dead Zone).
// - Function declarations → function definition available.

// **B. Code Execution Phase**
// - Code executes line by line.
// - Variables get assigned values.
// - Functions are invoked.

// ## 5. Function Execution Context (FEC)
// - Created whenever a function is called.
// - Gets its own local execution environment.
// - Has its own variables and parameters.
// - Removed from the Call Stack after execution completes.

// ## 6. Call Stack
// - Manages execution contexts.
// - Follows **LIFO (Last In, First Out)**.
// - Global Execution Context is pushed first.
// - Function calls are pushed onto the stack.
// - Completed functions are popped from the stack.

// ### Example
// ```javascript
// function one() {
//     two();
// }

// function two() {
//     three();
// }

// function three() {
//     console.log("Hello");
// }

// one();
// ```

// Execution order:
// 1. GEC
// 2. one()
// 3. two()
// 4. three()
// 5. three() removed
// 6. two() removed
// 7. one() removed

// ## 7. Important Terms
// | Term | Meaning |
// |---|---|
// | GEC | Global Execution Context |
// | FEC | Function Execution Context |
// | AST | Abstract Syntax Tree |
// | TDZ | Temporal Dead Zone |
// | LIFO | Last In, First Out |
// | JIT | Just-In-Time Compilation |

// ## Quick Revision
// - JavaScript is single-threaded.
// - Execution Context = Environment to execute code.
// - GEC = Created when program starts.
// - FEC = Created when function is called.
// - Memory Phase = Sets up declarations.
// - Execution Phase = Executes statements.
// - Call Stack = Manages execution contexts.
// - Call Stack follows LIFO.