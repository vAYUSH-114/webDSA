# Heap

> Difficulty: Medium

---

## 📖 What is a Heap?

A **Heap** is a specialized, tree-based data structure that satisfies the **Heap Property**:
1. **Max-Heap Property**: The values of children are less than or equal to the parent node. The maximum element is at the root node.
2. **Min-Heap Property**: The values of children are greater than or equal to the parent node. The minimum element is at the root node.

It is always represented structurally as a **Complete Binary Tree**.

Visual Representation of a Max-Heap:
```
       100
      /   \
     19   36
    /  \  /
   17  3 25
```

---

## Why use Heaps?

- Rapid access to the minimum or maximum element in O(1) time.
- Highly useful for implementing priority queues.
- Standard engine behind Heap Sort.

---

## Under-the-Hood Array Representation

Because a heap is a complete binary tree, it can be mapped efficiently into a single contiguous array without pointers:
If index start is `0`:
- **Parent** node is at index: `(i - 1) / 2`
- **Left Child** node is at index: `2 * i + 1`
- **Right Child** node is at index: `2 * i + 2`

---

## Operations in C++ (Priority Queue)

```cpp
#include <queue>
using namespace std;

// Max-Heap (Default)
priority_queue<int> maxHeap;
maxHeap.push(10);
maxHeap.push(30);
maxHeap.push(20);
int maxVal = maxHeap.top(); // Returns 30
maxHeap.pop();              // Removes 30

// Min-Heap
priority_queue<int, vector<int>, greater<int>> minHeap;
minHeap.push(10);
minHeap.push(30);
int minVal = minHeap.top(); // Returns 10
```

---

# Custom Implementation Operations

## Heapify (Bubble-down logic key to restore heap balance)

```cpp
void heapify(vector<int>& arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;

    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}
```

Time Complexity
```
O(log n)
```

---

## Insertion (Bubble-up logic)

```cpp
void insert(vector<int>& arr, int val) {
    arr.push_back(val);
    int i = arr.size() - 1;
    while (i > 0 && arr[(i - 1) / 2] < arr[i]) {
        swap(arr[i], arr[(i - 1) / 2]);
        i = (i - 1) / 2;
    }
}
```

Time Complexity
```
O(log n)
```

---

# Time Complexity

| Operation | Complexity |
|-----------|------------|
| Get Max / Min | O(1) |
| Insert Element | O(log n) |
| Extract Max / Min | O(log n) |
| Heapify (Single Node Balance) | O(log n) |
| Build Heap (For N values) | O(n) |

---

# Advantages

- Instant access to target prioritization in O(1).
- Compact array-based storage: zero pointer overhead footprint.
- Heap Sort runs reliably within O(N log N) time limit.

---

# Disadvantages

- Search operations take O(N) linear scan time.
- Iterating in sorted order requires continuous extraction of items.

---

# Common Interview Questions

- Kth Largest Element in an Array
- Merge K Sorted Lists
- Find Median from Data Stream
- Task Scheduler

---

# Practice Problems

## Easy

- Kth Largest Element in a Stream
- Last Stone Weight

## Medium

- Kth Largest Element in an Array
- Top K Frequent Elements
- K Closest Points to Origin

## Hard

- Find Median from Data Stream
- Merge k Sorted Lists

---

# Summary

- Structured as Complete Binary Tree stored using flat Array vectors.
- Minimum or maximum values are accessed instantly at index 0.
- Rebalancing (heapification) is capped at log-node depth O(log n).
