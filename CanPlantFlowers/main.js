/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @return {boolean}
 */
var canPlaceFlowers = function (flowerbed, n) {
  // As we iterate through the flowerbed, we need to see if the current iteration, last iteration, and next iteration
  // equal 0. If so, we can subtract one from n. When n = 0, we can return true, else false

  let plotsToFind = n;
  let canPlantNMore = false;

  for (let i = 0; i < flowerbed.length; i++) {
    if(n === 0) {
        return canPlantNMore = true
    }
    if (i === 0 && i === flowerbed.length - 1 && flowerbed[i] === 0) {
      flowerbed[i] = plotsToFind--;
    }
    if (i === 0 && flowerbed[i] === 0 && flowerbed[i + 1] === 0) {
      flowerbed[i] = plotsToFind--;
    }
    if (
      i === flowerbed.length - 1 &&
      flowerbed[i] === 0 &&
      flowerbed[i - 1] === 0
    ) {
      flowerbed[i] = plotsToFind--;
    }
    if (
      flowerbed[i] === 0 &&
      flowerbed[i - 1] === 0 &&
      flowerbed[i + 1] === 0
    ) {
      flowerbed[i] = plotsToFind--;
    }
    if (i === flowerbed.length - 1 && plotsToFind > 0) {
      return canPlantNMore;
    }
    if (plotsToFind === 0) {
      return (canPlantNMore = true);
    }
  }

  return canPlantNMore;
};

console.log(canPlaceFlowers([0, 0, 0, 0, 0, 1, 0, 0], 0));

// Flowerbed is an array of integers made up of ones and zeroes
// n is an integer that asks, can this many more flowers be planted?
// There cannot be any consecutive ones (i.e. 0, 1, 1; 1, 1, 0)
// The only acceptable pattern is (0, 1, 0)
// The condition to find if a flower can be planted would be: 0, 0, 0
