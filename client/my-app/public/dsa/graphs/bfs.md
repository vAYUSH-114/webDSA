# Breadth First Search (BFS)

> Difficulty: Medium

---

## 📖 What is Breadth First Search?

**Breadth First Search (BFS)** is a graph traversal algorithm that visits nodes level-by-level, exploring all neighbor nodes closest to the starting node before moving deeper down the path layers.

Think of it like ripples expanding in water from a splash point.

Visual Flow:
```
      (1) Start
     /   \
   (2)   (3)   Level 1
   / \     \
 (4) (5)   (6) Level 2
```

---

## Why use BFS?

- Bounded shortest path finder: Finds the shortest path in unweighted graphs.
- Web crawler baseline tool: Indexes web links level-by-level.
- Used inside social network applications to identify degrees of connection links.

---

## BFS Implementation in C++

```cpp
#include <iostream>
#include <vector>
#include <queue>

using namespace std;

void bfs(int startNode, const vector<vector<int>>& adjList) {
    int numNodes = adjList.size();
    vector<bool> visited(numNodes, false);
    queue<int> q;

    visited[startNode] = true;
    q.push(startNode);

    while(!q.empty()) {
        int curr = q.front();
        q.pop();
        cout << curr << " ";

        for(int neighbor : adjList[curr]) {
            if(!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
}
```

---

# Time & Space Complexity

Let $V$ be the number of vertices and $E$ be the number of edges.

## Time Complexity
```
O(V + E)
```
Each vertex is enqueued/dequeued once, and every edge is checked during node expansion.

## Space Complexity
```
O(V)
```
Used by the visited tracker array and the node queue buffers.

---

# Time Complexity Table

| Component | Space | Time |
|-----------|-------|------|
| BFS Traversal | O(V) | O(V + E) |

---

# Advantages

- Guarantees finding the shortest path between start vertex and any target vertex in an unweighted graph.
- Simple queue implementation flow state.

---

# Disadvantages

- High memory footprints: Because BFS stores all active nodes at the current level, it requires substantial space in sparse or deep graphs.
- Unsuitable for finding shortest paths in weighted graphs (requires Dijkstra's algorithm instead).

---

# Common Interview Questions

- BFS Traversal
- Shortest Path in Binary Matrix
- Word Ladder
- Number of Islands (can be solved via BFS/DFS)
- Rotting Oranges

---

# Practice Problems

## Easy

- Find if Path Exists in Graph
- Flood Fill

## Medium

- 01 Matrix
- Rotting Oranges
- Open the Lock

## Hard

- Word Ladder

---

# Summary

- Level-order expansion traversal pattern.
- Relies on queue data buffers to structure the frontier.
- Shortest path solver for unweighted graphs in guaranteed O(V+E) duration.
