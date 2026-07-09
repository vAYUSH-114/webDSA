# Binary Search

> Difficulty: Easy

---

## 📖 What is Binary Search?

**Binary Search** is an efficient search algorithm that finds the position of a target value within a **sorted array**. It works by repeatedly dividing the search interval in half.

Visual Concept:
```
Sorted Array: [ 10, 14, 19, 26, 27, 31, 35, 42, 44 ]
Find Target: 35

Step 1: Low=0, High=8, Mid=4 -> Value=27 (Target > 27, update Low=5)
Step 2: Low=5, High=8, Mid=6 -> Value=35 (Target == 35, Found!)
```

---

## Why use Binary Search?

- Drastically reduces search time from linear $O(N)$ scanning to logarithmic $O(\log N)$.
- Extremely fast for massive datasets (can search billions of records in under 30 operations).
- Fundamental tool for solving search spaces rather than just arrays (search space answer ranges).

---

## Binary Search Implementation in C++

```cpp
#include <iostream>
#include <vector>

using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int low = 0;
    int high = arr.size() - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2; // Prevents overflow

        if (arr[mid] == target)
            return mid; // Target index
        else if (arr[mid] < target)
            low = mid + 1;
        else
            high = mid - 1;
    }
    return -1; // Target not found
}
```

---

# Time & Space Complexity

Let $n$ be the number of elements in the sorted array.

## Time Complexity
```
O(log n)
```

## Space Complexity
```
O(1)
```
Uses constant memory space.

---

# Time Complexity Table

| Component | Space | Average Time | Worst Time |
|-----------|-------|--------------|------------|
| Binary Search | O(1) | O(log n) | O(log n) |

---

# Advantages

- Speed: Performs search queries in $O(\log N)$ steps.
- Simplicity: Very simple memory state.
- Highly adaptable to binary search on answer patterns (e.g. finding dynamic configuration thresholds).

---

# Disadvantages

- Requires input collections to be strictly pre-sorted.
- Random access data representation (like vectors or arrays) must be supported. Cannot be done efficiently on standard singly linked lists.

---

# Common Interview Questions

- Search in Rotated Sorted Array
- Find First and Last Position of Element in Sorted Array
- Search Insert Position
- Peak Index in a Mountain Array
- KoKo Eating Bananas (Binary Search on Answer)

---

# Practice Problems

## Easy

- Binary Search
- First Bad Version
- Search Insert Position

## Medium

- Search in Rotated Sorted Array
- Find Minimum in Rotated Sorted Array
- Koko Eating Bananas

## Hard

- Median of Two Sorted Arrays
- Split Array Largest Sum

---

# Summary

- Fast $O(\log n)$ search across sorted datasets.
- Continually splits search space in half.
- Highly adaptable to finding boundaries or custom functions.
