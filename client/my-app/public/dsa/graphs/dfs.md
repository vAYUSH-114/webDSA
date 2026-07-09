# Depth First Search (DFS)

> Difficulty: Medium

---

## 📖 What is Depth First Search?

**Depth First Search (DFS)** is a graph traversal algorithm that moves recursively along a single branch layout as far deep as possible before backtracking to check remaining side branches.

Think of exploring a maze by walking a single path to a dead-end before backing up.

Visual Flow:
```
      (1) Start
     /   \
   (2)   (5)   
   / \
 (3) (4)
Traversal Sequence: 1 -> 2 -> 3 -> 4 -> 5
```

---

## Why use DFS?

- Fundamental base for topological sorting applications.
- Used to detect cycles in directed or undirected graphs.
- Excellent for puzzle solving (e.g., finding paths in mazes or validating configurations).

---

## DFS Implementation in C++ (Recursive)

```cpp
#include <iostream>
#include <vector>

using namespace std;

void dfsHelper(int u, const vector<vector<int>>& adjList, vector<bool>& visited) {
    visited[u] = true;
    cout << u << " ";

    for(int neighbor : adjList[u]) {
        if(!visited[neighbor]) {
            dfsHelper(neighbor, adjList, visited);
        }
    }
}

void dfs(int startNode, const vector<vector<int>>& adjList) {
    int numNodes = adjList.size();
    vector<bool> visited(numNodes, false);
    dfsHelper(startNode, adjList, visited);
}
```

---

# Time & Space Complexity

Let $V$ be the number of vertices and $E$ be the number of edges.

## Time Complexity
```
O(V + E)
```
Every node is visited once and its adjacency list list elements scanned.

## Space Complexity
```
O(V)
```
For recursion call stacks representing maximum path depth heights.

---

# Time Complexity Table

| Component | Space | Time |
|-----------|-------|------|
| DFS Traversal | O(V) (call stack) | O(V + E) |

---

# Advantages

- Requires less memory than BFS on wide tree/graph layouts.
- Can detect cycles and determine connected components natively.
- Works cleanly using recursive architectures.

---

# Disadvantages

- Does not guarantee the shortest path to a node.
- Can run into deep recursion call stack errors (Stack Overflow) on large graph networks.

---

# Common Interview Questions

- DFS Traversal
- Course Schedule (Topological Sort)
- Number of Islands
- Path Sum
- Word Search

---

# Practice Problems

## Easy

- Find if Path Exists in Graph
- Flood Fill
- Island Perimeter

## Medium

- Number of Islands
- Max Area of Island
- Course Schedule

## Hard

- Word Search II
- Reconstruct Itinerary

---

# Summary

- Deep first, branch back later traversal architecture.
- Built on recursion or stack arrays.
- Perfect for cycle detection, component counting, and topological calculations.
