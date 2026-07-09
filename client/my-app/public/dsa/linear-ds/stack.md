# Stack

> Difficulty: Easy

---

## 📖 What is a Stack?

A **Stack** is a linear data structure that follows the **Last-In, First-Out (LIFO)** principle. The element that is inserted last is the first one to be removed.

Imagine a stack of dinner plates; you add new plates on the top, and you remove plates from the top as well.

Example:
```
   |   50  |  <- Top
   |   40  |
   |   30  |
   |   20  |
   |   10  |
   +-------+
```

---

## Why use Stacks?

- Essential for backing up dynamic state during recursive processes.
- Used inside browsers to manage navigation history (Back button).
- In compilers for parenthesis matching and infix-to-postfix conversions.

---

## Declaration in C++

```cpp
#include <stack>
using namespace std;

stack<int> s;
s.push(10);
s.push(20);
int topVal = s.top(); // returns 20
s.pop();              // removes 20
```

---

## Under-the-Hood Representation

A stack is commonly adapted from standard dynamic structures like arrays, vectors, or linked lists.
Using an array:
- Keep an index tracker `top` (starts at `-1`).
- `Push` increments `top` and writes value at `arr[top]`.
- `Pop` decrements `top`.

---

# Operations

## Push (Insert Element on Top)

```cpp
void push(int value) {
    if (top >= size - 1) {
        cout << "Stack Overflow" << endl;
        return;
    }
    arr[++top] = value;
}
```

Time Complexity
```
O(1)
```

---

## Pop (Remove Element from Top)

```cpp
void pop() {
    if (top < 0) {
        cout << "Stack Underflow" << endl;
        return;
    }
    top--;
}
```

Time Complexity
```
O(1)
```

---

## Get Top Element

```cpp
int peek() {
    if (top < 0) {
        cout << "Stack is empty" << endl;
        return -1;
    }
    return arr[top];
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
| Push | O(1) |
| Pop | O(1) |
| Peek / Top | O(1) |
| Size / isEmpty | O(1) |

---

# Advantages

- Extremely fast insertion and deletion.
- Very simple to implement using arrays or linked lists.
- Memory efficient since no index manipulation is exposed to top-level code.

---

# Disadvantages

- No random access: You can't read the 3rd element without popping off elements above it.
- Array-based stacks can reach capacity limits (Stack Overflow).

---

# Common Interview Questions

- Design Min Stack (O(1) retrieval of current minimum)
- Balanced Parentheses validation
- Implement Queue using Stacks
- Next Greater Element
- Evaluate Postfix Expression

---

# Practice Problems

## Easy

- Min Stack
- Valid Parentheses
- Implement Queue using Stacks

## Medium

- Next Greater Element I
- Outer Parentheses Removal
- Online Stock Span

## Hard

- Largest Rectangle in Histogram
- Trapping Rain Water

---

# Summary

- LIFO: Last In First Out structure.
- Simplistic design, perfect for recursion traceback.
- Standard operations perform in constant O(1) time complexity.
