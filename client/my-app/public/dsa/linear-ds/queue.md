# Queue

> Difficulty: Easy

---

## 📖 What is a Queue?

A **Queue** is a linear data structure that follows the **First-In, First-Out (FIFO)** sequence model. The element inserted first is the one that gets removed first.

Think of a real-life queue of people waiting in line; the first person to join the line is the first one served.

Example:
```
Insert (Enqueue) → [ 40 | 30 | 20 | 10 ] → Remove (Dequeue)
                     ↑             ↑
                    Rear          Front
```

---

## Why use Queues?

- Ideal for standard asynchronous task scheduling (e.g., CPU job scheduling, printer queues).
- Standard buffer representation for IO data streams.
- Core component for Breadth-First Search (BFS) graph traversals.

---

## Declaration in C++

```cpp
#include <queue>
using namespace std;

queue<int> q;
q.push(10); // Enqueue
q.push(20);
int frontVal = q.front(); // returns 10
q.pop();   // Dequeue (removes 10)
```

---

## Under-the-Hood Representation

Queues can be built using:
- **Array**: Requires careful indexing of `front` and `rear` pointers. To avoid wasting memory space, a **Circular Queue** is used where the end wraps around to the beginning.
- **Linked List**: Inserting at tail and removing from head in O(1).

---

# Operations

## Enqueue (Insert element at tail)

```cpp
void enqueue(int value) {
    if (isFull()) return;
    rear = (rear + 1) % capacity;
    arr[rear] = value;
    size++;
}
```

Time Complexity
```
O(1)
```

---

## Dequeue (Remove element from front)

```cpp
void dequeue() {
    if (isEmpty()) return;
    front = (front + 1) % capacity;
    size--;
}
```

Time Complexity
```
O(1)
```

---

## Get Front element

```cpp
int getFront() {
    if (isEmpty()) return -1;
    return arr[front];
}
```

Time Complexity
```
O(1)
```

---

# Time Complexity

| Operation | Complexity |
|-----------|------------|
| Enqueue | O(1) |
| Dequeue | O(1) |
| Front / Peek | O(1) |
| Rear | O(1) |

---

# Advantages

- Perfect for sequential tracking.
- Prevents resource starvation/hogging (ensures fair order distribution).
- Constant time execution O(1) for standard operations.

---

# Disadvantages

- Random access is not possible.
- Standard array representation suffers from static capacity issues unless circular wrapping or dynamic vectors are used.

---

# Common Interview Questions

- Implement Stack using Queues
- Design Circular Queue
- Number of Recent Calls
- Rotting Oranges (BFS simulation)
- Sliding Window Maximum

---

# Practice Problems

## Easy

- Implement Stack using Queues
- Number of Recent Calls

## Medium

- Design Circular Queue
- Rotting Oranges
- Matrix 01

## Hard

- Shortest Path in a Grid with Obstacles Elimination

---

# Summary

- FIFO: First In First Out structure.
- Front index handles dequeue, rear index handles enqueue.
- Fundamental driver for BFS traversals.
