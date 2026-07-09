# Fenwick Tree (Binary Indexed Tree)

> Difficulty: Hard

---

## 📖 What is a Fenwick Tree?

A **Fenwick Tree** (also known as a **Binary Indexed Tree (BIT)**) is a data structure that maintains prefix sums dynamic states of an array. It supports prefix sum queries and point updates in **$O(\log N)$ time** with minimal code complexity and exceptional speed.

Visual representation of interval mappings:
```
Tree Index   Responsible Range
    1 [0001]   -> Array[0]
    2 [0010]   -> Array[0..1]
    3 [0011]   -> Array[2]
    4 [0100]   -> Array[0..3]
    5 [0101]   -> Array[4]
```
The tree uses binary logic representations (extracting the Least Significant Bit via `i & (-i)`) to find parent ranges dynamically.

---

## Why use Fenwick Trees?

- Solves Dynamic Prefix Sum queries efficiently.
- Extremely low memory footprint: Requires the exact same memory space $O(N)$ as the input array itself (unlike Segment Trees which need $4N$).
- Shorter source code implementation footprint than Segment Trees.

---

## Fenwick Tree C++ Implementation

```cpp
#include <iostream>
#include <vector>

using namespace std;

class FenwickTree {
    int n;
    vector<int> bit;

public:
    FenwickTree(int n) {
        this->n = n;
        bit.assign(n + 1, 0); // 1-based indexing tree
    }

    // Add val to index idx (1-based)
    void update(int idx, int val) {
        for (; idx <= n; idx += idx & (-idx)) {
            bit[idx] += val;
        }
    }

    // Get prefix sum from 1 to idx
    int query(int idx) {
        int sum = 0;
        for (; idx > 0; idx -= idx & (-idx)) {
            sum += bit[idx];
        }
        return sum;
    }

    // Range sum query between l and r (1-based)
    int rangeQuery(int l, int r) {
        return query(r) - query(l - 1);
    }
};
```

---

# Time & Space Complexities

Let $n$ be the number of elements in the array.

## Time Complexities
- **Build**: $O(n)$
- **Update**: $O(\log n)$
- **Prefix Query**: $O(\log n)$

## Space Complexity
```
O(n)
```
Uses exact array size allocation mapping under the hood (zero extra pointer structures).

---

# Time & Space Comparison

| Structure | Build Time | Range Query Time | Point Update Time | Space Complexity |
|-----------|------------|------------------|-------------------|------------------|
| Fenwick Tree | O(N) | O(log N) | O(log N) | O(N) |
| Segment Tree | O(N) | O(log N) | O(log N) | O(4N) |

---

# Advantages

- Space Optimized: $O(N)$ memory bounds.
- Fast Constant Factors: Bitwise transitions (`idx & -idx`) execute exceptionally fast on CPUs.
- Code simplicity: Easy to memorize and code during interviews.

---

# Disadvantages

- Limited scope: Only works on invertible operations (like Sum, Product, XOR). It cannot directly compute Range Minimum Query (RMQ) without complex variations, whereas Segment Trees can.

---

# Common Interview Questions

- Range Sum Query - Mutable (Can be solved with Fenwick/Segment tree)
- Count of Smaller Numbers After Self
- Reverse Pairs
- Online Range Queries

---

# Practice Problems

## Medium

- Range Sum Query 2D - Mutable
- Count Inversions in an Array

## Hard

- Reverse Pairs
- Create Sorted Array through Instructions

---

# Summary

- Fast, binary-indexed prefix sum accumulator structure.
- Compact $O(N)$ storage footprint.
- Runs updates and prefix lookups in O(log n) time.
- Uses bitwise offset adjustments (`idx & -idx`) to move between indices.
