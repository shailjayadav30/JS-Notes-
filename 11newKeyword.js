/**
 * CONSTRUCTOR FUNCTIONS
 * ----------------------
 * - Used to create multiple objects with same structure
 * - Invoked using the `new` keyword
 */

function User(name, age) {
  this.name = name;
  this.age = age;
}

// Creating object
const shraddha = new User("shraddha", 21);

// Modifying property
shraddha.age = 12;

console.log(shraddha);

// Output:
// User { name: "shraddha", age: 12 }
