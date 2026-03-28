/**
 * SYMBOLS
 * --------
 */

const aadhar = Symbol("aadhar");

const details = {
  name: "shailja",
  [aadhar]: "123456",
};

Object.keys(details); // no symbol
Object.getOwnPropertySymbols(details); // symbol present