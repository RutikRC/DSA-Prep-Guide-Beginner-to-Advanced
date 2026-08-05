// Find the minimum value in an array

function findMin(arr) {
    if (arr.length === 0) {
        return undefined;
    }

    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
}

function findMax(arr){
    if (arr.length === 0) {
        return undefined;
    }
    let max = arr[0];

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > max){
            max = arr[i];
        }
    }
    return max;
}

// Generate an array of random integers
function randomGenerateArrayElements(size = 10, min = -100, max = 100) {
    const arr = [];

    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }

    return arr;
}

// If this file is run directly
if (require.main === module) {
    const cliArgs = process.argv.slice(2);

    // Use CLI arguments if provided, otherwise generate a random array
    const arr =
        cliArgs.length > 0
            ? cliArgs.map(Number)
            : randomGenerateArrayElements();

    console.log("Generated Array:", arr);
    console.log("Minimum Value:", findMin(arr));
    console.log("Maximum Value:", findMax(arr));
}

module.exports = {
    findMin,
    findMax,
    randomGenerateArrayElements,
};