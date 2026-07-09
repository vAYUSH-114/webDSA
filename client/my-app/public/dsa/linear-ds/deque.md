# Deque (Double Ended Queue)

> Difficulty: Medium

---

## 📖 What is a Deque?

A **Deque** (pronounced "deck") structure stands for **Double-Ended Queue**. It is an advanced sequence layout where insertions and deletions can occur at both the **front** and the **rear** ends.

Example:
```
Insert Front → [ 10 | 20 | 30 | 40 ] ← Insert Rear
Remove Front ←                       → Remove Rear
```

---

## Why use Deque?

- Blends advantages of both Stack (LIFO) and Queue (FIFO).
- Ideal for algorithms requiring dual-sided access (like Sliding Window configurations).
- Supports fast growth at both ends compared to a single-sided array vector.

---

## Declaration in C++

```cpp
#include <deque>
using namespace std;

deque<int> dq;
dq.push_back(20);  // [20]
dq.push_front(10); // [10, 20]
dq.push_back(30);  // [10, 20, 30]

dq.pop_front();    // removes 10 -> [20, 30]
dq.pop_back();     // removes 30 -> [20]
```

---

## Under-the-Hood Representation

In C++, `std::deque` is not stored in a single contiguous block of memory. It stores data chunks inside an array of pointer blocks. When one memory block is filled up, another chunk is allocated, and its address is appended to the map.
This hybrid design enables:
- Fast insertion/deletion at endpoints in O(1).
- Fast random access using mathematical maps offset indexing in O(1).

---

# Operations

## Insert Front

```cpp
dq.push_front(val);
```

Time Complexity
```
O(1)
```

---

## Insert Back

```cpp
dq.push_back(val);
```

Time Complexity
```
O(1)
```

---

## Delete Front / Back

```cpp
dq.pop_front();
dq.pop_back();
```

Time Complexity
```
O(1)
```

---

# Time Complexity

| Operation | Complexity |
|-----------|------------|
| Push Front | O(1) |
| Push Back | O(1) |
| Pop Front | O(1) |
| Pop Back | O(1) |
| Random Access `dq[i]` | O(1) |

---

# Advantages

- Insert/remove at absolute front and tail are extremely efficient at O(1) complexity.
- Supports random access (`dq[i]`) unlike a standard list node structure.
- Memory reallocation does not require copying the entire dataset to a new location.

---

# Disadvantages

- Slight access overhead compared to vectors (due to double pointer dereferencing).
- Iterators require multi-step tracking logic under the hood.

---

# Common Interview Questions

- Sliding Window Maximum
- Implement Stack and Queue using Deque
- Design absolute Min-Max tracking structures
- Palindrome checker using deque

---

# Practice Problems

## Easy

- Implement Stack and Queue using Deque

## Medium

- Sliding Window Maximum
- Design Front Middle Back Queue
- Jump Game VI

## Hard

- Shortest Subarray with Sum at Least K

---

# Summary

- Double-Ended Queue: supports push/pop at both front and back.
- Complex chunked memory allocation mapping architecture.
- Full array indexing capability under constant O(1) complexity.
