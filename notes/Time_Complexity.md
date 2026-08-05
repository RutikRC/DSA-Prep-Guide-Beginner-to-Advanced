# Time Complexity Reference

Understanding time complexity helps you compare algorithms in a way that is independent of language, hardware, or implementation details.

## Runtime vs Time Complexity
- Runtime is the actual time a program takes to run.
- Actual runtime depends on:
  - programming language
  - implementation style
  - compiler or interpreter
  - computer hardware
  - operating system and background tasks
  - size of the input data
- Because these factors vary, actual runtime is not a good way to compare algorithms.

## What Is Time Complexity?
- Time complexity is an abstract measure of how many operations an algorithm performs as input size grows.
- It counts the number of basic steps or operations, not seconds.
- The input size is usually called `n`.
- If an algorithm does twice as much work for twice as much input, it is linear.

## One Operation
- A single operation is a step that takes constant time, such as:
  - comparing two values
  - accessing an array element
  - swapping two values
- Constant time means the operation takes the same amount of time no matter how large `n` is.
- Grouping a few constant-time actions into one operation does not change the complexity.

## Big O Notation
- Big O notation describes the upper bound of an algorithm's runtime.
- It focuses on the worst-case behavior as input size grows.
- Common Big O classes:
  - `O(1)` — constant time
  - `O(log n)` — logarithmic time
  - `O(n)` — linear time
  - `O(n log n)` — linearithmic time
  - `O(n^2)` — quadratic time
  - `O(n^3)` — cubic time
  - `O(2^n)` — exponential time

## Example Time Complexities
- `O(1)` — looking up a specific array element by index.
- `O(n)` — finding the smallest value in an array by checking each item once.
- `O(n^2)` — simple sorting algorithms like bubble sort, selection sort, and insertion sort.
- `O(n log n)` — efficient sorting algorithms like quicksort and mergesort on average.

## Best, Average, and Worst Case
- Some algorithms always take the same number of operations for a given `n`. For those, best, average, and worst cases are the same.
- Other algorithms depend on the actual input values:
  - best case: the fastest possible scenario
  - average case: the expected scenario for random input
  - worst case: the slowest possible scenario, often used for comparison
- Sorting algorithms often have different best, average, and worst cases.

## Why Worst Case Matters
- Worst-case complexity gives a reliable upper bound on runtime.
- It helps you compare algorithms safely, even when input data is difficult or unusual.
- For many problems, worst-case time is the most important measure.

## Big O in Practice
- When `n` is small, time complexity is less important.
- As `n` grows, the highest-order term dominates.
- Lower-order terms and constant factors are ignored in Big O notation.

## Mathematical Idea (Optional)
- Big O compares two functions by how they grow.
- If `f(n)` is the runtime of an algorithm and `g(n)` is a simpler function, then `f(n)` is `O(g(n))` if:
  - there are positive constants `C` and `n0`
  - for all `n > n0`, `f(n) <= C * g(n)`
- This means `g(n)` grows at least as fast as `f(n)` for large inputs.

## Common Growth Patterns
- Constant time: `O(1)`
- Logarithmic time: `O(log n)`
- Linear time: `O(n)`
- Linearithmic time: `O(n log n)`
- Quadratic time: `O(n^2)`
- Cubic time: `O(n^3)`
- Exponential time: `O(2^n)`

## Summary
- Use time complexity to compare algorithms abstractly.
- Focus on how runtime scales with input size, not the exact execution time.
- Big O notation expresses the worst-case upper bound.
- The most useful improvements come from moving to a lower complexity class.
