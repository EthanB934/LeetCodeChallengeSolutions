var reverseVowels = function (s) {
  // Known values, both in uppercase and lowercase
  const vowels = ["a", "A", "e", "E", "i", "I", "o", "O", "u", "U"];

  // Stores found vowels in given strings
  const indexValues = [];

  // Iterates through the given string to see if vowels array includes indexed value
  for (let i = 0; i < s.length; i++) {
    if (vowels.includes(s[i])) {
      // If so, add the vowel to the initialized array
      indexValues.push(s[i]);
    }
  }

  // Keeps count of current iteration in nested loop
  let subLoopIterationCount = 0;

  // Initialized array to place vowels in opposite indices
  let reverseVowelsString = [];

  // Begin iterating the given string backwards
  for (let i = s.length - 1; i >= 0; i--) {
    // When a vowel is found in the reverse iteration
    if (vowels.includes(s[i])) {
      // Index our built array of found vowels in the given string
      for (let j = 0; j < indexValues.length; j++) {
        // Index the array containing the reversed vowels at out outer loop's count
        reverseVowelsString[i] = indexValues[subLoopIterationCount];
        // Place the first found vowel of the string at the given string's index, during reversal

        // Let will not keep count in this loop because we must break to continue iterating the given string
        subLoopIterationCount++;
        break;
      }
    } else {
      // If the given string does not have a vowel at this given index, keep the character in the same position
      reverseVowelsString[i] = s[i];
    }
  }

  // Join together the string from the built array of strings
  return reverseVowelsString.join("");
};

console.log(reverseVowels("Ice Cream"));
