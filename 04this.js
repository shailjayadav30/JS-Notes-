/**
 * THIS KEYWORD
 * --------------
 */

// Node (strict mode)
"use strict";

console.log(this); // {}

function fn() {
  console.log(this); // undefined
}
// In strict mode → this = undefined
// In non-strict → this = global
/**
 * THIS IN OBJECTS
 * ----------------
 */
// THIS DEPENDS HOW A FUNCTION IS CALLED
const filmSet = {
  crew: "Spot boys",

  arrange: () => {
    console.log(this.crew); // undefined ❌    //!this → global object (or {} in Node)
  },

  prepareProps() {
    console.log(this.crew); // Spot boys

    function inner() {
      console.log(this.crew); // undefined
    }

    inner();

    const arrow = () => {
      console.log(this.crew); // Spot boys  //!parent prepareProps
    };

    arrow();
  },
  outsidearrow: () => {
    console.log(this.crew); // undefined
  },
};

filmSet.outsidearrow();
