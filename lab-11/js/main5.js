function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
const fiveTimes = createMultiplier(5);

console.log(double(4)); 
console.log(triple(4)); 
console.log(fiveTimes(4)); 