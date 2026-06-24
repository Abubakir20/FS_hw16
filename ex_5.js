function isPolindrom (number) {
     return (String(number) === ((String(number)).split('').reverse()).join(''));
}

console.log(isPolindrom(1621));