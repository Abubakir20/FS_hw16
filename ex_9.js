function twoSortedArrays (arr1, arr2) {
   return arr1.concat(arr2).sort((a, b) => a - b);
}

console.log(twoSortedArrays([1, 3, 5, 9], [2, 4, 6, 8]));