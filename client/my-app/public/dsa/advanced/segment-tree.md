# Segment Tree

> Difficulty: Hard

---

## 📖 What is a Segment Tree?

A **Segment Tree** is a linear-based tree structure used to store information about intervals or segments of an array. It allows querying elements in a range and updating individual array values in **logarithmic O(log N) time**.

Visual Structure (Range Sum query for `[0 - 3]`):
```
            [0-3] (Sum=20)
           /      \
    [0-1] (Sum=7)   [2-3] (Sum=13)
    /     \         /     \
  [0]     [1]     [2]     [3]
 (Val=3) (Val=4) (Val=6) (Val=7)
```

---

## Why use Segment Trees?

- Solves Range Query problems (Sum, Min, Max, GCD) alongside pointwise updates.
- If we used a prefix sum list, updates would take $O(N)$ times. If we used standard arrays, queries would take $O(N)$. Segment Trees optimize both operations to $O(\log N)$.

---

## Segment Tree C++ Implementation (Range Sum Query)

```cpp
#include <iostream>
#include <vector>

using namespace std;

class SegmentTree {
    int n;
    vector<int> tree;

    void build(const vector<int>& arr, int node, int start, int end) {
        if (start == end) {
            tree[node] = arr[start];
            return;
        }
        int mid = start + (end - start) / 2;
        build(arr, 2 * node, start, mid);
        build(arr, 2 * node + 1, mid + 1, end);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    void update(int node, int start, int end, int idx, int val) {
        if (start == end) {
            tree[node] = val;
            return;
        }
        int mid = start + (end - start) / 2;
        if (idx <= mid)
            update(2 * node, start, mid, idx, val);
        else
            update(2 * node + 1, mid + 1, end, idx, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    int query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0; // range completely outside
        if (l <= start && end <= r) return tree[node]; // range completely inside

        int mid = start + (end - start) / 2;
        int p1 = query(2 * node, start, mid, l, r);
        int p2 = query(2 * node + 1, mid + 1, end, l, r);
        return p1 + p2;
    }

public:
    SegmentTree(const vector<int>& arr) {
        n = arr.size();
        if (n == 0) {
            throw invalid_argument("SegmentTree requires a non-empty array");
        }
        tree.resize(4 * n, 0);
        build(arr, 1, 0, n - 1);
    }
    void update(int idx, int val) {
        update(1, 0, n - 1, idx, val);
    }
    int query(int l, int r) {
        return query(1, 0, n - 1, l, r);
    }
};
```

---

# Time & Space Complexities

Let $n$ be the number of elements in the array.

## Time Complexities
- **Build**: $O(n)$
- **Update**: $O(\log n)$
- **Query**: $O(\log n)$

## Space Complexity
```
O(n)
```
Typically requires an array size of $4N$ to model the binary tree layout index nodes safely.

---

# Time Complexity Table

| Operation | Array (Brute) | Prefix Array | Segment Tree |
|-----------|---------------|--------------|--------------|
| Point Update | O(1) | O(N) | O(log N) |
| Range Query | O(N) | O(1) | O(log N) |

---

# Advantages

- Perfect balance: update and query are both optimized to $O(\log N)$.
- Extremely flexible: Can support Range Sums, Range Minimums (RMQ), Range Maximums, GCDs, etc., by changing merge functions.

---

# Disadvantages

- Tree representation uses significant memory ($4N$ arrays).
- Relatively long and complex code template to write compared to Fenwick trees.

---

# Common Interview Questions

- Range Sum Query - Mutable
- Range Minimum Query (RMQ)
- Count of Smaller Numbers After Self
- Create Sorted Array through Instructions

---

# Practice Problems

## Medium

- Range Sum Query - Mutable
- Range Min Max Queries

## Hard

- Count of Smaller Numbers After Self
- Count of Range Sum
- Falling Squares

---

# Summary

- Divides arrays into range segment nodes.
- Builds in $O(N)$ time.
- Queries and point updates run in $O(\log N)$ steps.
- Uses memory footprint of $4N$.
