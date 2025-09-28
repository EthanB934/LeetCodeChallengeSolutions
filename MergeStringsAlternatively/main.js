




var mergeAlternately = function(word1, word2) {
    const iterations = (word1.length + word2.length) / 2

    let mergedString = ""

    for (let i = 0; i <= iterations; i++) {
        if(!word1[i]) {
            mergedString += word2.slice(i, word2.length)
            break;
        }
        // if(word1[i]) {
            mergedString += word1[i]
        // }
        if(!word2[i]) {
            mergedString += word1.slice(i + 1, word1.length)
            break;
        }
        // if(word2[i]) {
            mergedString += word2[i]    
        // }
    }
    console.log(mergedString)
};

mergeAlternately( " E T H A N ", " B R O W N ")









// I cannot break out of the inner loop early. 
// j will reset to iterate at index 0.

// I cannot return early out of the nested for loop. 
// The for loop quits iterating entirely. It returns the first iteration of each string

// I cannot allow the for inner for loop to continue iterating through itself first
// I must somehow iterate the outer loop, then the inner loop, and restart in the outer loop on the second index of the string
