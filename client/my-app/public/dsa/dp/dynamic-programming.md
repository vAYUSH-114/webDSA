# Dynamic Programming

> Difficulty: Hard

---

## 📖 What is Dynamic Programming?

**Dynamic Programming (DP)** is an algorithmic paradigm that solves complex problems by breaking them down into simpler **overlapping subproblems**, computing the solutions to these subproblems just once, and storing their results to avoid redundant calculations.

It is basically recursion with **memory storage**.

To apply DP, a problem must exhibit two key properties:
1. **Overlapping Subproblems**: Solving the overall problem involves solving the same subproblems repeatedly.
2. **Optimal Substructure**: An optimal solution to the problem can be constructed from optimal solutions of its subproblems.

---

## Why use Dynamic Programming?

- Transforms exponential $O(2^N)$ recursion runs into highly optimized polynomial $O(N)$ or $O(N \cdot M)$ speeds.
- Prevents recalculation of repeated function calls using table storage.

---

## DP Approaches

1. **Top-Down (Memoization)**: Solves recursively and stores computed values in a lookup table (e.g., hash map or array) before returning.
2. **Bottom-Up (Tabulation)**: Solves iteratively by starting from base states and filling up the DP table sequentially.

---

## Example: Fibonacci Sequence in C++

```cpp
#include <iostream>
#include <vector>

using namespace std;

// 1. Top-Down (Memoization)
int fibMemo(int n, vector<int>& memo) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n]; // Return stored state
    return memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
}

// 2. Bottom-Up (Tabulation)
int fibTab(int n) {
    if (n <= 1) return n;
    vector<int> dp(n + 1);
    dp[0] = 0;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}
```

---

# Time & Space Complexity

For state count $S$ and transition time per state $T$:

## Time Complexity
```
O(S * T)
```
For example, Fibonacci checks $N$ states in $O(1)$ transfer times -> $O(N)$ total.

## Space Complexity
```
O(S)
```
Storage for memoization arrays/maps. Often optimized further using state-variable pointers.

---

# Time Complexity Comparison Table

| Approach | Time Complexity | Space Complexity |
|----------|-----------------|------------------|
| Brute Force Recursion | O(2^n) | O(n) (call stack) |
| Memoization (Top-down) | O(n) | O(n) (table + stack) |
| Tabulation (Bottom-up) | O(n) | O(n) (table) |
| Optimized Tabulation | O(n) | O(1) (variable swap) |

---

# Advantages

- Massive reduction in time complexity boundary calculations.
- Clean mathematical formulation (Recurrence Relations).

---

# Disadvantages

- High space overheads to maintain state arrays.
- Coming up with recurrence formulas can be difficult and unintuitive.

---

# Common Interview Questions

- 0/1 Knapsack Problem
- Longest Common Subsequence (LCS)
- Longest Increasing Subsequence (LIS)
- Edit Distance
- Coin Change
- Climbing Stairs

---

# Practice Problems

## Easy

- Climbing Stairs
- Min Cost Climbing Stairs
- Divisor Game

## Medium

- Coin Change
- House Robber
- Longest Common Subsequence
- Unique Paths

## Hard

- Edit Distance
- Trapping Rain Water (DP solution variant)
- Burst Balloons

---

# Summary

- Core concepts: Overlapping Subproblems & Optimal Substructure.
- Implemented recursively (Memoization) or iteratively (Tabulation).
- Dramatically cuts search runtimes by storing historical subproblem solutions.
