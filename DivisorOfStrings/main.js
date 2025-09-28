/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */

// This function assesses the character patterns between two strings
var gcdOfStrings = function(str1, str2) {
    // a = length of string one
    // b = length of string two
    function gcd(a, b) {
      // This is a recursive helper function.
      // It will only return when b is 0. Otherwise, it calls itself again.
      // In the recursion, string two takes the place of string one
        return b === 0 ? a : gcd(b, a % b);
    }

    // If the results of both expressions do not equal the same string
    // there is no pattern, return an empty string
    if (str1 + str2 !== str2 + str1) return "";

    // The GCD of the lengths is the length of the pattern
    const len = gcd(str1.length, str2.length);
    return str1.slice(0, len);
};

console.log(gcdOfStrings("ABCABCABCABC", "ABCABCABCABC"));

// Does string 2 equal string 1 when string 2 equals the length of string 1

// The second string will always be smaller than the first
// The second string must be able to form the first, through concatenation
// The return is the remainder of string 1
// If the two strings share no pattern, return an empty string
