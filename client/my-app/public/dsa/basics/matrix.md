# Matrix (2D Arrays)

> Difficulty: Easy

---

## 📖 What is a Matrix?

A **matrix** (or 2D array) is a multi-dimensional structure resembling a table with rows and columns. It stores elements of the same data type.

Example of a 3x3 matrix:
```
       Col 0  Col 1  Col 2
Row 0:   1      2      3
Row 1:   4      5      6
Row 2:   7      8      9
```

---

## Why use Matrices?

- Essential for representing grids (game boards, image pixels, coordinate maps).
- Direct layout for linear algebra operations.
- Dynamic representation of graphs (Adjacency Matrix).

---

## Declaration in C++

```cpp
// Static 2D Array
int matrix[3][3] = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

// Dynamic 2D Array using Vectors
vector<vector<int>> dynamicMatrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
```

---

## Memory Representation

In memory, 2D arrays are stored in a contiguous block in either **Row-Major Order** (standard in C/C++) or **Column-Major Order**.

Row-Major representation of the 3x3 matrix above:
```
[1, 2, 3, 4, 5, 6, 7, 8, 9]
```
Calculating memory address of element at `[row][col]`:
`Address = BaseAddress + (row * TotalColumns + col) * sizeof(DataType)`

---

# Operations

## Traversal

```cpp
int rows = 3, cols = 3;
for(int i = 0; i < rows; i++) {
    for(int j = 0; j < cols; j++) {
        cout << matrix[i][j] << " ";
    }
}
```

Time Complexity
```
O(rows * cols)
```

---

## Access Element

```cpp
int element = matrix[row][col];
```

Time Complexity
```
O(1)
```

---

## Modification

```cpp
matrix[row][col] = newValue;
```

Time Complexity
```
O(1)
```

---

# Time Complexity

| Operation | Complexity |
|-----------|------------|
| Access / Modify Element | O(1) |
| Row / Column Traversal | O(N) where N is row/column size |
| Full Matrix Traversal | O(R * C) |

---

# Advantages

- Grid representation fits natural mental models.
- Fast element retrieval using static row & column indices in O(1).
- Easy nested-loop usage for processing boundaries.

---

# Disadvantages

- Standard static matrix sizes are fixed at compile time.
- Resizing standard 2D arrays dynamically requires manual allocation or nested vectors.
- Higher memory overhead compared to linear structures.

---

# Common Interview Questions

- Transpose of a Matrix
- Rotate Matrix by 90 Degrees
- Spiral Matrix Traversal
- Search in a 2D Sorted Matrix (Binary Search on 2D)
- Set Matrix Zeroes

---

# Practice Problems

## Easy

- Transpose Matrix
- Search a 2D Matrix

## Medium

- Spiral Matrix
- Rotate Image (90 degrees matrix)
- Set Matrix Zeroes

## Hard

- Largest Rectangle in Histogram (often used in matrix sub-problems)
- Maximal Rectangle

---

# Summary

- A table-like data structure mapping to contiguous linear memory under the hood.
- Stored as Row-Major order in C++.
- Retrieval of elements is highly optimized in O(1) time.
