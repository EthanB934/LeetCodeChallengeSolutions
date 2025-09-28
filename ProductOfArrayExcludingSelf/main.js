// Problem: Multiply all elements in an integer array, not using the current index of that array
// Example: Given array [1, 2, 3, 4]
// Output: [
// 24, 2 * 3 * 4
// 12, 1 * 3 * 4
// 8,  1 * 2 * 4
// 6]  1 * 2 * 3 

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
  const productArray = [];
  
  for (let i = 0; i < nums.length; i++) {
    let exclusion = i;

    const redefinedArray = removeCurrentElement(i, nums)

    const product = productOfArrayElements(redefinedArray)

    productArray.push(product)

  }

  return productArray;
};

function removeCurrentElement(currentIndex, array) {
    const exclusionaryArray = [];

    for(let i = 0; i < array.length; i++) {
        const lastIndex = array.length - 1;
        if(currentIndex === lastIndex) {
            const redefinedArray = array.pop()
            return array
        }

        if(i === currentIndex) {
            i++;
        }
        
        exclusionaryArray.push(array[i])

    }

    return exclusionaryArray
}


function productOfArrayElements(array) {
    let product = 0;

    for (let i = 0; i < array.length; i++) {
        if(array.length === 1) {
            return array[i]
        }
        if(i === 0) {
            product = array[i];
            i++;
        }
        product *= array[i]
    }
    
    if(product === -0) {
        product = 0
    }
    
    return product
}

console.log(productExceptSelf([1, 2, 3]))

/* Strategy 1: 
    The return of the function call needs to also be an array of integers
    I will need to initialize an array within the scope of this function

    Do I need a helper function?
    The main reason: it will save me from running a nested loop in this function call

    Why would I need a nested for loop?
    I need to somehow reiterate through the array as I am calculating the product without the current iterator
    And, how do I begin the looping process with a condition if not current index?
    I could extract the current value at that index
    
    For example:
    indexValue = 1 (as in the given example)
    I could write the condition: 
    if(nums[i] === indexValue) {
        return;
    }
    else {
        product * nums[i]
    }
*/