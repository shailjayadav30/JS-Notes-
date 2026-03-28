/**
 * SCOPE
 * ------
 */

// function scope (var)
function hello() {
  var str = "hello from shailja";
  console.log(str);
}

hello();
console.log(str); // ❌ ReferenceError

// block scope (let, const)
{
  let a = 10;
}
// console.log(a); ❌