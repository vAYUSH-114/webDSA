# Arrays

> Difficulty: Easy

---

## 📖 What is an Array?

An **array** is a linear data structure that stores elements of the **same data type** in **contiguous memory locations**.

Each element can be accessed directly using its index.

Example:

```
Index:  0   1   2   3   4
Value: 10  20  30  40  50
```

---

## Why use Arrays?

- Fast random access
- Easy traversal
- Cache friendly
- Simple implementation

---

## Declaration in C++

```cpp
int arr[5];

int arr[5] = {1,2,3,4,5};

vector<int> arr = {1,2,3,4,5};
```

---

## Memory Representation

```
Address

1000 → 10
1004 → 20
1008 → 30
1012 → 40
1016 → 50
```

Since every integer occupies 4 bytes, every next element is stored after 4 bytes.

---

# Operations

## Traversal

```cpp
for(int i=0;i<n;i++)
{
    cout<<arr[i]<<" ";
}
```

Time Complexity

```
O(n)
```

---

## Access

```cpp
cout<<arr[3];
```

Time Complexity

```
O(1)
```

---

## Insertion

To insert an element, shift all elements to the right.

```cpp
for(int i=n;i>pos;i--)
    arr[i]=arr[i-1];

arr[pos]=value;
```

Time Complexity

```
O(n)
```

---

## Deletion

```cpp
for(int i=pos;i<n-1;i++)
    arr[i]=arr[i+1];
```

Time Complexity

```
O(n)
```

---

# Time Complexity

| Operation | Complexity |
|-----------|------------|
| Access | O(1) |
| Search | O(n) |
| Insert | O(n) |
| Delete | O(n) |

---

# Advantages

- Simple
- Fast indexing
- Low memory overhead

---

# Disadvantages

- Fixed size
- Costly insertion
- Costly deletion

---

# Common Interview Questions

- Find Largest Element
- Find Second Largest
- Rotate Array
- Move Zeroes
- Kadane's Algorithm
- Merge Sorted Arrays
- Majority Element

---

# Practice Problems

## Easy

- Two Sum
- Remove Duplicates
- Best Time to Buy and Sell Stock

## Medium

- Product of Array Except Self
- Rotate Array
- Set Matrix Zeroes

## Hard

- First Missing Positive

---

# Summary

- Contiguous memory
- Random Access O(1)
- Traversal O(n)
- Insertion O(n)
- Deletion O(n)