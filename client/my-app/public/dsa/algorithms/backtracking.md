# Backtracking

> Difficulty: Hard

---

## 📖 What is Backtracking?

**Backtracking** is a systematic algorithmic technique for solving problems recursively by trying to build a solution incrementally, **one piece at a time**, and **removing (backtracking)** those solutions that fail to satisfy the constraints of the problem at any point in time.

It is basically an organized, pruned version of brute-force search.

Visual Concept (State Space Tree):
```
          [Start]
         /       \
     Choice 1    Choice 2
       /            \
  Candidate 1A     Candidate 2A 
     (Valid)         (Invalid - BACKTRACK!)
```

---

## Why use Backtracking?

- Exhaustive solver: Finds all possible configuration solutions (permutations, subsets, sudoku fills).
- Early Pruning: Aborts paths immediately when constraints are violated, saving massive CPU cycles compared to generic brute force.
- Elegance: Uses clean recursion trees.

---

## Backtracking Implementation in C++ (Permutations of String)

```cpp
#include <iostream>
#include <vector>
#include <string>

using namespace std;

void permute(string& s, int l, int r, vector<string>& result) {
    if (l == r) {
        result.push_back(s);
        return;
    }

    for (int i = l; i <= r; i++) {
        swap(s[l], s[i]);          // Make choice
        permute(s, l + 1, r, result); // Recurse
        swap(s[l], s[i]);          // Backtrack (undo choice)
    }
}
```

---

# Time & Space Complexity

Backtracking search domains are typically exponential or factorial because they explore permutations or powersets:

## Time Complexity
```
O(K^N) or O(N!) // where K is choices available and N is length/depth boundaries
```

## Space Complexity
```
O(N) // recursive call stack depth limit
```

---

# Time Complexity Table

| Component | Space | Average Time |
|-----------|-------|--------------|
| Backtracking Search | O(N) | Exponential / Factorial |

---

# Advantages

- Perfect fit for combinatorial configurations.
- Simplifies finding multiple different valid answers.
- Early invalid-path termination (pruning) optimizes search loops cleanly.

---

# Disadvantages

- High performance limits: Exponential runtime speeds make backtrack solvers impractical for massive datasets.
- Debugging nested recursive stack calls is relatively complex.

---

# Common Interview Questions

- N-Queens Problem
- Sudoku Solver
- Subsets / Power Set generation
- Permutations
- Word Search

---

# Practice Problems

## Easy

- Binary Watch

## Medium

- Subsets
- Permutations
- Combination Sum
- Word Search

## Hard

- N-Queens
- Sudoku Solver

---

# Summary

- Incremental candidate assembly structure.
- Reverts latest choice (backtracks) if state evaluation fails.
- Typical exponential execution footprint, optimized using domain pruning.
