/* fibonacci series */
// The Fibonacci numbers are very useful for introducing algorithms, so before we continue, here is a short introduction to Fibonacci numbers.

// The Fibonacci numbers are named after a 13th century Italian mathematician known as Fibonacci.

// The two first Fibonacci numbers are 0 and 1, and the next Fibonacci number is always the sum of the two previous numbers, so we get 0, 1, 1, 2, 3, 5, 8, 13, 21, ...

// The Fibonacci numbers are defined by the following recurrence relation:
// F(0) = 0, F(1) = 1
// F(n) = F(n - 1) + F(n - 2), for n > 1

// Create fibonacci numbers.
// Create
// 0
// 1
// 1
// 2    
// 3
// 5
// 8
// 13
// 21



function generateFibonacciSeries(n) {
    if (!Number.isInteger(n) || n <= 0) {
        return [];
    }

    const series = [0];
    if (n === 1) return series;

    series.push(1);
    for (let i = 2; i < n; i++) {
        series.push(series[i - 1] + series[i - 2]);
    }

    return series;
}

// If this file is run directly, accept a CLI argument and print the series
if (require.main === module) {
    const arg = parseInt(process.argv[2], 10);
    const n = Number.isInteger(arg) && arg > 0 ? arg : 10; // default 10
    console.log(generateFibonacciSeries(n).join(' '));
}

module.exports = { generateFibonacciSeries };