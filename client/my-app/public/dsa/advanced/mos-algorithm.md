# Mo's Algorithm

> Difficulty: Hard

---

## 📖 What is Mo's Algorithm?

**Mo's Algorithm** is an optimization technique designed to solve **offline range query** problems. By ordering queries in a specific block-based format, it reduces total state modifications, achieving an overall time complexity of **$O((N + Q) \sqrt{N})$** instead of a naive brute-force $O(N \cdot Q)$.

The technique divides the array into blocks of size $\sqrt{N}$ and sorts the queries such that:
1. Queries are grouped by the block index of their left pointer ($L / \sqrt{N}$).
2. Queries in the same block group are sorted of their right pointers ($R$) in ascending order.

This minimizes pointer shifting across query transitions.

Visual sorting representation:
```
Queries sorted by: Block(L) first, then by R index.
Blocks: [  Block 0  ][  Block 1  ][  Block 2  ]
        0  1  2  3   4  5  6  7   8  9  10 11  (Array Indices)
Query A: [L=2, R=5]  -> Left in Block 0
Query B: [L=1, R=10] -> Left in Block 0 (sorted after A if RA < RB)
Query C: [L=6, R=8]  -> Left in Block 1 (sorted last)
```

---

## Why use Mo's Algorithm?

- Solves complex queries (like counting unique elements in a range) where standard updates of Segment or Fenwick trees are too difficult to implement.
- Reduces runtime complexity to $O(N\sqrt{N})$ using pointer adjustments.

---

## Mo's Algorithm C++ Implementation (Query Sum example)

```cpp
#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>

using namespace std;

int blockSize;

struct Query {
    int L, R, id;
    bool operator<(const Query& other) const {
        int block_own = L / blockSize;
        int block_other = other.L / blockSize;
        if (block_own != block_other)
            return block_own < block_other;
        return (block_own & 1) ? (R < other.R) : (R > other.R); // Hilbert curve optimization variant
    }
};

void add(int idx, const vector<int>& arr, int& currentSum) {
    currentSum += arr[idx];
}

void remove(int idx, const vector<int>& arr, int& currentSum) {
    currentSum -= arr[idx];
}

vector<int> solveQueries(vector<int>& arr, vector<Query>& queries) {
    int n = arr.size();
    int q = queries.size();
    blockSize = sqrt(n);

    sort(queries.begin(), queries.end());

    vector<int> answers(q);
    int currL = 0, currR = -1;
    int currentSum = 0;

    for (const Query& query : queries) {
        int L = query.L;
        int R = query.R;

        // Shift pointers and update states
        while (currL > L) {
            currL--;
            add(currL, arr, currentSum);
        }
        while (currR < R) {
            currR++;
            add(currR, arr, currentSum);
        }
        while (currL < L) {
            remove(currL, arr, currentSum);
            currL++;
        }
        while (currR > R) {
            remove(currR, arr, currentSum);
            currR--;
        }

        answers[query.id] = currentSum;
    }
    return answers;
}
```

---

# Time & Space Complexities

Let $N$ be the number of elements in the array and $Q$ be the number of queries.

## Time Complexity
```
O((N + Q) * sqrt(N))
```
- The left pointer $L$ moves at most $O(Q \sqrt{N})$ times because it shifts by at most $\sqrt{N}$ values inside blocks.
- The right pointer $R$ moves at most $O(N)$ times per block group, accumulating to $O(N \cdot \sqrt{N})$ shifts total.

## Space Complexity
```
O(Q)
```
Memory is required to store queries and compile output answer lists.

---

# Advantages

- Applicable in situations whereSegment or Fenwick trees cannot easily merge segment values.
- Runs very fast on actual computers due to memory cache friendliness.

---

# Disadvantages

- Works **only offline**: All query parameters must be completely known in advance before sorting can be processed. It cannot process live runtime queries.
- No support for array modifications (static data only).

---

# Common Interview Questions

- Range Query Frequency counting
- Static Range Distinct Elements count (D-Query)
- Powerful Array queries

---

# Practice Problems

## Hard

- SPOJ DQUERY (D-query - Distinct Elements in Range)
- Powerful Array (Codeforces)
- Tree Queries (Mo's on Trees - Tree Flattening reduction)

---

# Summary

- Offline range query optimization parser.
- Groups queries into $\sqrt{N}$ blocks to limit pointer travel.
- Runs in $O((N+Q)\sqrt{N})$ processing time.
- Static data sets only (no online updates supported).
