function findDublicate (arr) {
    let newArr = [];
    for (let i of arr) {
        if(newArr.includes(i)) {
            return false;
        } else {
            newArr.push(i);
        }
    }
    return true;
}

console.log(findDublicate([1, 2, 3, 4, 6]))