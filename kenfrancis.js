i// File name: KenFrancis.js
// Assignment: Define a function thatchecks if a numberis even or odd
// Autor:KenFrancis

/**
*Function: is even
takes one input parameter (num) and checks whether
*thenumber is even or not
*@param {number}num -The number to check.
*@return {boolean}- return true if num is even, false otherwise
*/
function iseven(num) {
       //Use modulo operator (%) to check divisibility by 2
     if (num % 2=== 0) {
         return true; // Number is even
      } else {
         return false;// number is odd
      }
}

//Test case
console.log(iseven(4));   //Expect output:
true
console.log(iseven(7));   //Expect output:
false
console.log(iseven(9));    //Expect output:
false

