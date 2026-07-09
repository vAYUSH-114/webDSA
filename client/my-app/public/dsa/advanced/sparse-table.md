# Sparse Table

> Difficulty: Hard

---

## 📖 What is a Sparse Table?

A **Sparse Table** is a data structure that answers range queries of static arrays. It is particularly famous for solving the **Range Minimum Query (RMQ)** in **$O(1)$ constant time** after an initial $O(N \log N)$ preprocessing phase.

It operates using binary decomposition powers of two ($2^j$). Any range $[L, R]$ can be represented as the union of two intervals of length $2^k$, where $2^k$ is the largest power of two that fits in the interval.

Visual representation of power-of-two blocks:
```
Index:   0   1   2   3   4   5   6   7
Length 1: [...] [...] [...] [...]
Length 2: [-----]     [-----]
Length 4: [-------------]
Length 8: [-----------------------------]
```

---

## Why use Sparse Tables?

- Best possible runtime speed for Range Minimum Queries: $O(1)$ query queries.
- Perfect for static array scenarios where the values are guaranteed to never change (no point updating allowed).
- Foundation for computing Lowest Common Ancestor (LCA) in trees.

---

## Sparse Table C++ Implementation (Range Minimum Query)

```cpp
#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
#include <stdexcept>

using namespace std;

class SparseTable {
    vector<vector<int>> st;
    vector<int> lg;

public:
    SparseTable(const vector<int>& arr) {
        int n = arr.size();
        // if n==0 you cannot use log then thats why
        if (n == 0) {
            throw invalid_argument("SparseTable requires a non-empty array");
        }
        int maxLog = log2(n) + 1;
        st.assign(n, vector<int>(maxLog));
        lg.assign(n + 1, 0);

        // Precompute logarithms
        for (int i = 2; i <= n; i++) {
            lg[i] = lg[i / 2] + 1;
        }

        // Base cases: range length 2^0 = 1
        for (int i = 0; i < n; i++) {
            st[i][0] = arr[i];
        }

        // Precompute table values
        for (int j = 1; j < maxLog; j++) {
            for (int i = 0; i + (1 << j) <= n; i++) {
                st[i][j] = min(st[i][j - 1], st[i + (1 << (j - 1))][j - 1]);
            }
        }
    }

    // Query Range Minimum in O(1)
    int query(int L, int R) {
        int j = lg[R - L + 1];
        return min(st[L][j], st[R - (1 << j) + 1][j]);
    }
};
```

---

# Time & Space Complexities

Let $n$ be the array size.

## Time Complexities
- **Preprocessing (Build)**: $O(n \log n)$
- **Query (for Idempotent operations like Min/Max/GCD)**: $O(1)$
- **Query (for Non-Idempotent operations like Sum)**: $O(\log n)$

## Space Complexity
```
O(n log n)
```
Memory is used to store the 2D table array representation ($N \times \log N$).

---

# Time & Space Comparison For RMQ (Range Minimum Query)

| Structure | Build Time | Query Time | Update Time | Space Complexity |
|-----------|------------|------------|-------------|------------------|
| Sparse Table | O(N log N) | O(1) | Not Supported | O(N log N) |
| Segment Tree | O(N) | O(log N) | O(log N) | O(N) |

---

# Advantages

- Instant lookup speeds: Answers queries in $O(1)$ constant time for min/max functions.
- Simple logic: No complex pointer tracking.

---

# Disadvantages

- Complete lack of update capability: Modifying even one array element requires rebuild of the entire table in $O(N \log N)$ time.
- Uses more space compared to linear structures.

---

# Common Interview Questions

- Static Range Minimum Query
- Lowest Common Ancestor (using RMQ reduction)
- Longest Common Prefix of two suffixes

---

# Practice Problems

## Medium

- Range Minimum Query (Static)
- Lowest Common Ancestor of a Binary Tree (Convert to RMQ)

## Hard

- Longest Common Prefix (LCP) queries on Suffix Arrays

---

# Summary

- Static range query solver using powers-of-two decomposition.
- $O(N \log N)$ build time.
- $O(1)$ instant query output for idempotent functions (min, max, gcd).
- Zero update support.
