/**
 * @param {string} s
 * @return {string}
 */

// 1. Create a function reverseWordsInAString
// This function will be responsible for reversing an array of found words in a string

function reverseWords(string) {
// This function receives a string, but we must make sure that:
// There is no leading white space
// And that there is no trailing white space

const trimmedString = string.trim();

const wordsArray = stringParse(trimmedString)

const reversedWordOrder = [];
for (let i = wordsArray.length - 1; i > -1; i--) {
  reversedWordOrder.push(wordsArray[i])
}

const reversedString = reversedWordOrder.join(" ")
foundWords = [];
return reversedString

}

// Now that there is no leading or trailing white space, I need to iterate through the string to find any additional white space between the words
// This will be handled by a helper function, stringParser.
// The return of string parser will be an array of found words. 
// The helper function needs to be defined before the invocation of the reverseWords function call

// This array needs to be outside of the scope of the recursive function, else it's values will be reset during the recursion
let foundWords = [];

var stringParse = function (s) {
  // This function will be responsible for separating words in a string by encounter white space
  // This function will be recursive and will need to return if a certain criterion is met
  // This criterion will be if the string has no more length.

  // To keep from an infinite loop I need to track the completion of the iterator

  let iterationComplete = false;

  if(s.length === 0) {
    // Update the value of the iterator's completion, at this point, the array is complete
    iterationComplete = true;
    return; 
  }

  // I need to keep track of the current iteration value to slice the string
  let lastIteratedCharacterIndex = 0;

  // If the criterion is not met, then proceed with iterating each character
  for (let i = 0; i < s.length; i++) {
    // Update the lastIteratedCharacterIndex outside of the scope of the for loop
    lastIteratedCharacterIndex++;

    if (s[i] === " " && i === 0) {
    // This is a case where white space is leading a word in a string
    // This white space could not be trimmed at the beginning of function stack
    // This will keep any white space indices out of the return array
    break;
  }

    // Now we must check each possibility that the current iterating character is or is not white space
    if (s[i] === " ") {
      let foundWord = s.slice(0, i);
      foundWords.push(foundWord);
      break;
    }

    // Lastly, when we get to the end of the string, we cannot continue to iterate. We have found the last word
  if (i === s.length - 1 && s.length + 1 !== " ") {
        let finalWord = s.slice(0, i + 1);
        foundWords.push(finalWord);
        iterationComplete = true;
        break;
    }
  }

  // Since the word has been found, we can pass a new string to this function that discludes the found word using recursion
  if(iterationComplete) {
    // The iteration is complete, the array contains all of the found words
    return foundWords
  }
  else {
    // The iteration is incomplete, continue the recursion process
    stringParse(s.slice(lastIteratedCharacterIndex, s.length));
    return foundWords
  }

};


console.log(reverseWords("  This  is  my new  string  I  would  really  like  to  see  this  string  reversed  "))