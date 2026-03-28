/**
 * HOISTING
 * --------
 */

// var → hoisted + initialized as undefined
console.log(a); // undefined
var a = 10;

// let → hoisted but in TDZ
console.log(x); // ❌ ReferenceError
let x;

// const → must be initialized
const h = "shailja";