# Sliding Window

> Difficulty: Medium

---

## 📖 What is the Sliding Window pattern?

The **Sliding Window** is an algorithmic pattern optimization used to reduce contiguous subarray or substring search loops. Rather than re-evaluating nested elements, the algorithm maintains a "window" using two pointers (`left` and `right`) and slides it across the collection structure.

Visual Concept (Window of size 3):
```
Array: [ 1, 3, -1, -3, 5, 3, 6, 7 ]

Step 1: [ 1,  3, -1] -3,  5,  3,  6,  7   (Sum = 3)
Step 2:  1, [ 3, -1. -3]  5,  3,  6,  7   (Sum = -1)
Step 3:  1,  3, [-1, -3,  5]  3,  6,  7   (Sum = 1)
```

---

## Why use Sliding Window?

- Converts $O(N^2)$ brute-force nested loop algorithms into linear $O(N)$ operations.
- Minimizes redundant updates of window subset states.
- Great fit for network transmission structures (TCP Sliding Window).

---

## Sliding Window Implementation in C++ (Max Sum Subarray of size K)

```cpp
#include <iostream>
#include <vector>
#include <numeric>

using namespace std;

int maxSubarraySum(const vector<int>& arr, int k) {
    int n = arr.size();
    if (n < k) return -1;

    // Sum of first window
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += arr[i];

    int maxSum = windowSum;

    // Slide window
    for (int i = k; i < n; i++) {
        windowSum += arr[i] - arr[i - k]; // add current, drop oldest
        maxSum = max(maxSum, windowSum);
    }
    return maxSum;
}
```

---

# Types of Sliding Windows

1. **Fixed Size**: Window size $K$ remains constant (e.g. Max sum subarray of size K).
2. **Variable Size**: Window expands or contracts dynamically based on constraint criteria (e.g. Longest substring without repeating characters).

---

# Time & Space Complexity

Let $n$ be the number of elements in the array.

## Time Complexity
```
O(n)
```
Each element is visited at most twice (once by the front explorer pointer, once by the rear recovery pointer).

## Space Complexity
```
O(1) // or O(K) if auxiliary frequency maps are maintained
```

---

# Time Complexity Table

| Component | Space | Average Time | Worst Time |
|-----------|-------|--------------|------------|
| Sliding Window | O(1) or O(N) | O(N) | O(N) |

---

# Advantages

- Speed: Drops nested arrays operation times to O(N).
- Clean state changes: updates window margins in constant time O(1).

---

# Disadvantages

- Only works on contiguous layouts (structures where subarrays are adjacent).
- Hard to structure when subarray order invariants are not maintained.

---

# Common Interview Questions

- Maximum Sum Subarray of Size K
- Longest Substring Without Repeating Characters
- Minimum Window Substring
- Sliding Window Maximum

---

# Practice Problems

## Easy

- Maximum Sum Subarray of Size K
- Minimum Difference Between Highest and Lowest of K Scores

## Medium

- Longest Substring Without Repeating Characters
- Permutation in String
- Fruit Into Baskets

## Hard

- Minimum Window Substring
- Sliding Window Maximum

---

# Summary

- Avoids recalculations of contiguous blocks using two sliding boundary pointers.
- Reduces time complexities to $O(N)$ linear speed.
- Supports both fixed and dynamic window formats.
