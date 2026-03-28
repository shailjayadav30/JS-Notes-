/**
 * OBJECTS IN JAVASCRIPT
 * =====================
 * - Objects store data in key-value pairs
 * - Keys are strings (or Symbols)
 * - Values can be any data type
 * - Objects are NON-primitive (reference type) ❗
 */

/**
 * 1. CREATING OBJECTS
 * -------------------
 */

// Method 1: Object literal (recommended)
const obj = {};

// Method 2: Object constructor
const car = new Object();
car.name = "Bolero";

// Expected:
// { name: "Bolero" }

/**
 * 2. DEFINING & ACCESSING PROPERTIES
 * ----------------------------------
 */

const person = {
  name: "Shailja",
  gender: "female",
  age: 21,
  "degree or qualification": "Post graduation", // multi-word property
};

// Accessing properties
person.name; // "Shailja"
person["degree or qualification"]; // "Post graduation"

// Note:
// - Dot notation → for simple keys
// - Bracket notation → for dynamic or special keys

/**
 * 3. NUMERIC KEYS BEHAVIOR
 * ------------------------
 */

const ranks = {
  5: "ram",
  2: "shyam",
  4: "radhika",
  3: "shivani",
  1: "shraddha",
};

// Output (JS auto-sorts numeric keys in ascending order):
// {
//   '1': 'shraddha',
//   '2': 'shyam',
//   '3': 'shivani',
//   '4': 'radhika',
//   '5': 'ram'
// }

/**
 * To preserve insertion order:
 * Use non-numeric keys (strings with suffix/prefix)
 */

const rankHolders = {
  "5th": "ram",
  "4th": "shyam",
  "3rd": "radhika",
  "2nd": "shivani",
  "1st": "shraddha",
};

// Output preserves order as written

/**
 * 4. CHECKING PROPERTY EXISTENCE
 * ------------------------------
 */

// ❌ Wrong (treated as variable → ReferenceError)
// console.log(gender in person);

// ✅ Correct
console.log("gender" in person); // true

// Dynamic check
const key = "gender";
console.log(key in person); // true

/**
 * 5. LOOPING THROUGH OBJECT
 * -------------------------
 */

for (let key in person) {
  console.log(`key: ${key}, value: ${person[key]}`);
}

/**
 * 6. OBJECT REFERENCE (IMPORTANT ⚠️)
 * ---------------------------------
 * Objects are copied by reference, NOT by value
 */

const person2 = person;

// Modify one object
person2.name = "Riddhi";

// Both objects are affected ❗
console.log("person1:", person);
console.log("person2:", person2);

// Output:
// person1: { name: "Riddhi", ... }
// person2: { name: "Riddhi", ... }

/**
 * To create a real copy (shallow copy):
 */

const person3 = { ...person };

// or
const person4 = Object.assign({}, person);
person4.name = "shraddha";
person4.age = 12;

/**
 * OBJECT COMPARISON (IMPORTANT ⚠️)
 * --------------------------------
 */

const a = {};
const b = {};

console.log(a === b); // false   //!a and b are stored at different memory locations


/**
 * METHODS IN OBJECTS
 * -------------------
 * Methods are functions stored as object properties
 */

function intro() {
  console.log(`User name is ${this.name}`);
  console.log(`${this.name} graduated from ${this.college}`);
}

const user = {
  name: "shailja",
  college: "University of LKO",
  graduation: "MCA",

  // Method 1: External function reference
  introduction: intro,

  // Method 2: Function expression
  greet: function () {
    console.log(`Hello ${this.name}`);
  },

  // Method 3: Method shorthand (ES6)
  getCollege() {
    console.log(`College is ${this.college}`);
  },
};

// Reference copy
const shailja = user;

// Calling methods
shailja.introduction(); // User name is shailja



/**
 * OBJECT MANIPULATION
 * --------------------
 */

const movie = {
  name: "bahubali",
  release: 2020,
};

function coStar(actor, actress) {
  actor.coStar = actress;
  actress.coStar = actor;

  return {
    leading: actor,
    supporting: actress,
  };
}

movie.cast = coStar(
  { name: "prabhas", charge: 2000000 },
  { name: "deepika", charge: 1000000 }
);

console.log(movie.cast.leading);