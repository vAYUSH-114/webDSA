# Greedy Algorithms

> Difficulty: Medium

---

## 📖 What is a Greedy Algorithm?

A **Greedy Algorithm** is an algorithmic paradigm that builds up a solution piece by piece, always choosing the next piece that offers the **most obvious and immediate benefit (locally optimal)**, hoping that this choice will lead to the globally optimal solution.

Visual Concept:
```
Greedy choice at each step selects maximum path weight immediately:
        (10)
       /    \
     (2)    (15)  <- Greedy selects 15
     /        \
  (100)       (1) <- Next path choice is 1
Greedy Route: 10 -> 15 -> 1 (Total = 26)
Optimal Route: 10 -> 2 -> 100 (Total = 112)
(Greedy is not always globally optimal, but it is fast!)
```

---

## Why use Greedy Algorithms?

- Simple to design and code.
- High runtime efficiency: often works in linear ($O(N)$) or linearithmic ($O(N \log N)$) time.
- Highly effective when a mathematical proof guarantees that local choices yield global outcomes.

---

## Classic Greedy Example in C++: Activity Selection / Interval Scheduling

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

struct Activity {
    int start, finish;
    bool operator<(const Activity& other) const {
        return finish < other.finish; // Sort by finish time
    }
};

void maxActivities(vector<Activity>& currentActivities) {
    sort(currentActivities.begin(), currentActivities.end());

    cout << "Selected Activities: " << endl;
    int i = 0;
    cout << "(" << currentActivities[i].start << ", " << currentActivities[i].finish << ") ";

    for (int j = 1; j < currentActivities.size(); j++) {
        if (currentActivities[j].start >= currentActivities[i].finish) {
            cout << "(" << currentActivities[j].start << ", " << currentActivities[j].finish << ") ";
            i = j; // Update selection to current
        }
    }
}
```

---

# Time & Space Complexity

Greedy algorithms usually partition sorting operations or traversals:

## Time Complexity
```
O(n log n) // when sorting is required, or O(n) for direct parsing
```

## Space Complexity
```
O(1) // if modifications can be performed in-place
```

---

# Time Complexity Table

| Component | Space | Time |
|-----------|-------|------|
| Greedy Execution | O(1) or O(N) | O(N log N) |

---

# Advantages

- Exceptional execution speeds, drastically outperforming Dynamic Programming or backtracking.
- Clean and straightforward code structures.

---

# Disadvantages

- Suboptimal on many problems where future outcomes depend on non-greedy selection histories.
- Proving the mathematical correctness of a greedy choice can be extremely challenging.

---

# Common Interview Questions

- Fractional Knapsack
- Job Sequencing Problem
- Prim's / Kruskal's MST (both are Greedy)
- Huffman Coding
- Jump Game

---

# Practice Problems

## Easy

- Assign Cookies
- Lemonade Change

## Medium

- Gas Station
- Partition Labels
- Jump Game

## Hard

- Candy
- IPO

---

# Summary

- Selection is based solely on immediate local optimality.
- Often runs in $O(n \log n)$ due to initial sorting constraints.
- Fast execution path, but correctness verification is mandatory.
