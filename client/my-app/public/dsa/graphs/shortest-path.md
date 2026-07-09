# Shortest Path Algorithms

> Difficulty: Hard

---

## 📖 What are Shortest Path Algorithms?

**Shortest Path Algorithms** find the path between two vertices in a weighted graph such that the sum of the weights of its constituent edges is minimized.

Visual example:
```
      (A)---1---(B)
       |       / |
       4     2   3
       |   /     |
      (C)---5---(D)
Shortest Path from A to C: A -> B -> C (Weight = 1 + 2 = 3)
Instead of A -> C (Weight = 4)
```

---

## Top Algorithms

1. **Dijkstra's Algorithm**: Single-source shortest path tool. Works on graphs with non-negative weights.
2. **Bellman-Ford Algorithm**: Single-source shortest path tool. Handles negative weights and detects negative weight cycles.
3. **Floyd-Warshall Algorithm**: All-pairs shortest path tool. Solves distances between all combinations of vertex nodes.

---

## Dijkstra's Algorithm C++ implementation

```cpp
#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int INF = 1e9;

void dijkstra(int source, const vector<vector<pair<int, int>>>& adjList) {
    int V = adjList.size();
    vector<int> dist(V, INF);
    // min-heap containing pair: {distance, node}
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;

    dist[source] = 0;
    pq.push({0, source});

    while (!pq.empty()) {
        int u = pq.top().second;
        int d = pq.top().first;
        pq.pop();

        if (d > dist[u]) continue;

        for (auto neighbor : adjList[u]) {
            int v = neighbor.first;
            int weight = neighbor.second;

            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.push({dist[v], v});
            }
        }
    }
}
```

---

# Time & Space Complexities

Let $V$ be the number of vertices and $E$ be the number of edges.

| Algorithm | Edge Weights Constraints | Time Complexity | Space Complexity |
|-----------|--------------------------|-----------------|-----------------|
| Dijkstra (Min-Heap) | Non-negative only | O((V + E) log V) | O(V) |
| Bellman-Ford | Any (detects cycles) | O(V * E) | O(V) |
| Floyd-Warshall | Any | O(V^3) | O(V^2) |

---

# Advantages

- Dijkstra: Exceptionally fast for finding shortest path route calculations.
- Bellman-Ford: Handles negative edge margins safely.
- Floyd-Warshall: Calculates distances between all nodes at once.

---

# Disadvantages

- Dijkstra fails completely on graphs containing negative edge weights.
- Floyd-Warshall becomes highly resource intensive for large graphs due to the $O(V^3)$ complexity bounds.

---

# Common Interview Questions

- Dijkstra Template
- Network Delay Time
- Cheapest Flights Within K Stops
- Find the City With the Smallest Number of Neighbors at a Threshold Distance

---

# Practice Problems

## Medium

- Network Delay Time
- Path with Maximum Probability
- Cheapest Flights Within K Stops

## Hard

- Shortest Path Visiting All Nodes

---

# Summary

- Finds minimal weight paths across weighted graphs.
- Dijkstra: Best for positive edge weights ($O((V+E)\log V)$).
- Bellman-Ford: Best default for negative weights ($O(V \cdot E)$).
- Floyd-Warshall: The choice for query all-nodes mapping ($O(V^3)$).
