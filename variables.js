/*
console.log("first",a) //!output undefined 
*because it by default holds undefined  and when code reches at line 4 then undefined is replaced with value 10 .

var a=10;
console.log("second",a)  //!output 10
* default value of var is undefined if you will not initialize it with any value then it will  give undefined

console.log("message from above the fun",str)


function hello(){
    var str="hello from shailja"
    console.log("message from inside",str) //!output message from inside hello from shailja
}  


 console.log("message from outside",str) //! ReferenceError: str is not defined 
 *error occurs because in this case str is declared inside a function so it is functional scoped thats why it throws an error

 hello()


console.log("first", x); //! output cannot access x before initialization
//*because it is also hosited but  exists in the Temporal dead Zone  till it is declared
let x;

console.log("second", x); //! output second undefined

const h = "shailja"; //*const cannot be kept uninitialised
console.log(h); //! output shailja


//?var is functional scope and let is block scope

const ans=0.1+0.2===0.3  //!output false
console.log(ans)

*/

console.log(Number(undefined)); //!output Nan
console.log(Number(null)); //!output 0
console.log(Number(true)); //!output 1
console.log(Number("1111")); //!1111 and  if not number then it would have returned Nan

    //?  ****************************************THIS**********************************************
 //* in strict mode in node
// console.log(this) //! output {}

// function functionThis(){
//     console.log(this) //!  undefined
// }

// functionThis()

  //* in non strict mode in node
// console.log(this) //! output {}

// function functionThis(){
//     console.log(this) //!  global object
// }

// functionThis()

//? in browser in non strict mode 
// console.log(this) //! output  window object

// function functionThis(){
//     console.log(this) //!  window object
// }

// functionThis()


//? in browser in strict mode 
// console.log(this) //! output  window object

// function functionThis(){
//     console.log(this) //!  undefined
// }

// functionThis()