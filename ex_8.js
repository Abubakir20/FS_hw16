function isValid (scope) {
    while (
        scope.includes('[]') ||
        scope.includes('()') ||
        scope.includes('{}')
    ) {
        scope = scope.replace('[]', '');
        scope = scope.replace('()', '');
        scope = scope.replace('{}', '')
        console.log(scope)
    }
    return scope.length === 0;
}

console.log(isValid('[{}](({}){()}){[]}()'))