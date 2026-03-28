/**
 * TYPE CONVERSION
 * ----------------
 */

Number(undefined); // NaN
Number(null); // 0
Number(true); // 1
Number("1111"); // 1111

/**
 * FLOATING POINT ISSUE
 * ---------------------
 */

0.1 + 0.2 === 0.3; // false