function moveZeroes(arr) {
    arrZeroes = [];
    arrNumbers = [];
    for (let i = 0; i <= arr.length - 1; i++) {
        if (arr[i] === 0) {
            arrZeroes.push(arr[i]);
        } else {
            arrNumbers.push(arr[i]);
        }
    }
    return arrNumbers.concat(arrZeroes);
}

console.log(moveZeroes([0, 1, 2, 0, 3, 4, 0, 18, 5]));4