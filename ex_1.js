function twoSum(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let x = i + 1; x < arr.length; x++) {
            if (arr[x] + arr[i] === target) {
                return [i, x];
            }
        }
            
    }
}

const arr = [12, 4, 7, 5, 1];
console.log("Indexes:", twoSum(arr, 9));