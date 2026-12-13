function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

const numbers = new Set([1, 2, 3, 4, 5]);

processSet(numbers, number => {
    console.log(number * 2);
});
