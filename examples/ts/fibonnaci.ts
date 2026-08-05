// TypeScript Fibonacci series

export function generateFibonacciSeries(n: number): number[] {
	if (!Number.isInteger(n) || n <= 0) return [];

	const series: number[] = [0];
	if (n === 1) return series;

	series.push(1);
	for (let i = 2; i < n; i++) {
		series.push(series[i - 1] + series[i - 2]);
	}

	return series;
}

// CLI runner: `npx ts-node typescript/fibonnaci.ts 8` or compile then run
if (require.main === module) {
	const arg = parseInt(process.argv[2] as string, 10);
	const n = Number.isInteger(arg) && arg > 0 ? arg : 10;
	console.log(generateFibonacciSeries(n).join(' '));
}

export default generateFibonacciSeries;

