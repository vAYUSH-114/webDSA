# Minimum Spanning Tree (MST)

> Difficulty: Hard

---

## 📖 What is a Minimum Spanning Tree?

A **Minimum Spanning Tree (MST)** is a subset of the edges of a connected, edge-weighted undirected graph that connects all the vertices together, without any cycles, and with the **minimum possible total edge weight**.

If the graph has $V$ vertices, its MST will have exactly $V-1$ edges.

Visual Example:
```
Original Graph:       Spanning Tree:       Minimum Spanning Tree:
    (A)--2--(B)           (A)--2--(B)           (A)--2--(B)
     | \     |             |       |             |
     4  3    1             4       1             3    1
     |   \   |             |       |             |   /
    (C)--5--(D)           (C)     (D)           (C) (D)
(Total Wt = 15)       (Total Wt = 7)        (Total Wt = 6)
```

---

## Why use MST?

- Network design layout: Minimizes wiring/pipe costs to connect telecommunication networks or water supplies.
- Approximation algorithms for NP-hard problems (like Travelling Salesperson).
- Image segmentation clustering.

---

## Standard Algorithms

The two main greedy algorithms to find an MST are:
1. **Kruskal's Algorithm**: Sorts all edges by weight and progressively adds them if they don't form a cycle. Uses Disjoint Set Union (DSU).
2. **Prim's Algorithm**: Starts from a source node and greedily expands the tree by picking the cheapest connection. Uses Priority Queue.

---

## Kruskal's Algorithm C++ Code

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

struct Edge {
    int u, v, weight;
    bool operator<(const Edge& other) const {
        return weight < other.weight;
    }
};

struct DSU {
    vector<int> parent;
    DSU(int n) {
        parent.resize(n);
        for(int i = 0; i < n; i++) parent[i] = i;
    }
    int find(int i) {
        if (parent[i] == i)
            return i;
        return parent[i] = find(parent[i]);
    }
    bool unite(int i, int j) {
        int rootI = find(i);
        int rootJ = find(j);
        if (rootI != rootJ) {
            parent[rootI] = rootJ;
            return true;
        }
        return false;
    }
};

int kruskal(int V, vector<Edge>& edges) {
    sort(edges.begin(), edges.end());
    DSU dsu(V);
    int mstWeight = 0;
    int edgesCount = 0;

    for (Edge& edge : edges) {
        if (dsu.unite(edge.u, edge.v)) {
            mstWeight += edge.weight;
            edgesCount++;
            if (edgesCount == V - 1) break;
        }
    }
    
    if (edgesCount < V - 1) {
        return -1; // Graph is disconnected, MST cannot be formed
    }
    return mstWeight;
}
```

---

# Time Complexity

Let $V$ be the number of vertices and $E$ be the number of edges.

| Algorithm | Complexity | Data Structure Used |
|-----------|------------|---------------------|
| Kruskal's | O(E log E) or O(E log V) | Disjoint Set Union |
| Prim's (with Heap) | O(E log V) | Min-priority Queue |

---

# Advantages

- Guarantees the absolute cheapest acyclic connection pattern.
- Robust under large network parameters.

---

# Disadvantages

- Unsuitable for directed graph layouts (requires Arborescence algorithms instead).
- Graphs must be fully connected or else MST is impossible.

---

# Common Interview Questions

- Min Cost to Connect All Points
- Kruskal's / Prim's Template implementation
- Connecting Cities With Minimum Cost

---

# Practice Problems

## Medium

- Min Cost to Connect All Points
- Optimize Water Distribution in a Village

## Hard

- Swim in Rising Water
- Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree

---

# Summary

- Connects all nodes using exactly V-1 edges without cycle loops.
- Greedy design approach.
- Implemented with Kruskal's (DSU) or Prim's (Priority Queue).
