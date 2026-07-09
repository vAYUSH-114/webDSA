# Disjoint Set Union (DSU)

> Difficulty: Hard

---

## 📖 What is Disjoint Set Union?

**Disjoint Set Union (DSU)**, also known as a **Union-Find** data structure, keeps track of elements split into a number of non-overlapping (disjoint) sets. It supports two primary query operations:
1. **Find**: Determine which set a particular element belongs to (returns parent representative).
2. **Union**: Merge two separate sets together into a single set.

Visual Concept:
```
Separate Sets:
   {1, 2} and {3, 4}
Union(2, 3) connects them:
   {1, 2, 3, 4}
```

---

## Why use DSU?

- Highly efficient check to see if two nodes belong to the same connected component.
- Fundamental builder tool inside Kruskal's Minimum Spanning Tree algorithm.
- Supports near constant-time optimizations.

---

## DSU C++ Implementation (Optimized with Path Compression & Union by Rank)

```cpp
#include <iostream>
#include <vector>

using namespace std;

class DSU {
    vector<int> parent;
    vector<int> rank;

public:
    DSU(int n) {
        parent.resize(n);
        rank.assign(n, 0);
        for (int i = 0; i < n; i++) {
            parent[i] = i; // Node is its own parent initially
        }
    }

    // Find with Path Compression
    int find(int i) {
        if (parent[i] == i)
            return i;
        return parent[i] = find(parent[i]); // Compress path pointing directly to root
    }

    // Union by Rank
    bool unite(int i, int j) {
        int rootI = find(i);
        int rootJ = find(j);

        if (rootI != rootJ) {
            // Attach smaller rank tree under root of higher rank tree
            if (rank[rootI] < rank[rootJ]) {
                parent[rootI] = rootJ;
            } else if (rank[rootI] > rank[rootJ]) {
                parent[rootJ] = rootI;
            } else {
                parent[rootJ] = rootI;
                rank[rootI]++;
            }
            return true; // Union successful
        }
        return false; // Already in the same set
    }
};
```

---

# Optimizations Explained

1. **Path Compression**: During `find(i)`, each visited node is updated to point directly to the overall root. This flattens the tree.
2. **Union by Rank**: Always attaches the tree with smaller depth (rank) to the root of the tree with larger depth. This keeps tree depths balanced.

Using both optimizations reduces the time complexity of operations to **$O(\alpha(N))$**, where $\alpha$ is the Inverse Ackermann function. For all practical input sizes, $\alpha(N) \le 4$, making operations effectively **$O(1)$ constant time**.

---

# Time Complexity Table

| Operation | Brute Implementation | Optimized DSU (Rank + Path compression) |
|-----------|----------------------|-----------------------------------------|
| Find Set | O(N) | O(α(N)) ≈ O(1) |
| Union Sets | O(N) | O(α(N)) ≈ O(1) |

---

# Advantages

- Speed: Offers near constant-time capabilities.
- Cycle Detection: Essential for discovering cycles in undirected graph networks instantly.
- Code simplicity: Small footprint, works directly on indices.

---

# Disadvantages

- Only tracks connection components. It is not designed to easily lookup intermediate paths or retrieve specific routes between elements.

---

# Common Interview Questions

- Number of Connected Components in an Undirected Graph
- Redundant Connection
- Accounts Merge
- Friend Circles

---

# Practice Problems

## Medium

- Redundant Connection
- Number of Operations to Make Network Connected
- Accounts Merge

## Hard

- Longest Consecutive Sequence (Can be solved with DSU)
- Swim in Rising Water

---

# Summary

- Groups elements into disjoint sets.
- Optimized using Path Compression & Union by Rank rules.
- Achieves optimal $O(\alpha(N))$ time complexity, which is practically constant $O(1)$.
