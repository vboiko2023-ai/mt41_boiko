function harmonicSeries(n) {
    if (n <= 0) {
        return 0;
    }

    return 1 / n + harmonicSeries(n - 1);
}

console.log(harmonicSeries(1)); 
console.log(harmonicSeries(2));
console.log(harmonicSeries(3)); 
console.log(harmonicSeries(4)); 