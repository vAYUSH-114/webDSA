# Linked List

> Difficulty: Easy

---

## 📖 What is a Linked List?

A **Linked List** is a linear data structure in which elements are stored as independent nodes. Instead of being stored in contiguous memory spots, nodes are linked together using **pointers**.

Each node contains:
1. **Data**: The value stored in the node.
2. **Next Pointer**: Reference link to the next node in the sequence.

Example:
```
Head → [10 | Next] → [20 | Next] → [30 | NULL]
```

---

## Why use Linked List?

- Dynamic Size: Grows or shrinks at runtime.
- Insertion and Deletion at head/tail takes O(1) time without shifting elements.
- Memory efficient: Allocates memory only when required.

---

## Node Structure in C++

```cpp
struct Node {
    int data;
    Node* next;
    
    Node(int val) {
        data = val;
        next = nullptr;
    }
};

Node* head = new Node(10);
```

---

## Memory Representation

Nodes can be scattered anywhere in the memory heap:
```
Address   Node Contents
0x10A8 → [Data: 10, Next: 0x4D20]
0x4D20 → [Data: 20, Next: 0x90B8]
0x90B8 → [Data: 30, Next: NULL]
```

---

# Operations

## Traversal

```cpp
Node* temp = head;
while(temp != nullptr) {
    cout << temp->data << " -> ";
    temp = temp->next;
}
cout << "NULL" << endl;
```

Time Complexity
```
O(n)
```

---

## Insertion at Beginning

```cpp
Node* newNode = new Node(5);
newNode->next = head;
head = newNode;
```

Time Complexity
```
O(1)
```

---

## Deletion

To delete a node after a specific node:
```cpp
Node* nodeToDelete = temp->next;
temp->next = temp->next->next;
delete nodeToDelete;
```

Time Complexity
```
O(n) // if search is required, O(1) if node pointer is already known
```

---

# Time Complexity

| Operation | Best Case | Worst Case |
|-----------|-----------|------------|
| Search / Access | O(1) at head | O(n) |
| Insert / Delete (At Head) | O(1) | O(1) |
| Insert / Delete (At Tail) | O(1) if tail pointer exists | O(n) |

---

# Types of Linked Lists

1. **Singly Linked List**: Traversal in one direction only.
2. **Doubly Linked List**: Nodes contain pointers to both Next and Previous elements.
3. **Circular Linked List**: Last node points back to the first node.

---

# Advantages

- Dynamic sizing.
- Cheap insertions and deletions compared to arrays.
- Simple representation of queues, stacks.

---

# Disadvantages

- Random access is not supported. Must traverse from the head node.
- Pointers require extra memory space.
- Not cache-friendly (nodes are non-contiguous in memory).

---

# Common Interview Questions

- Reverse a Linked List
- Detect a Loop (Floyd's Cycle Finding Algorithm)
- Find Node where Cycle Starts
- Find Middle of Linked List (Tortoise and Hare technique)
- Merge Two Sorted Linked Lists
- Remove Nth Node from End

---

# Practice Problems

## Easy

- Reverse Linked List
- Middle of the Linked List
- Merge Two Sorted Lists

## Medium

- Linked List Cycle II
- Remove Nth Node From End of List
- Add Two Numbers

## Hard

- Merge k Sorted Lists
- Reverse Nodes in k-Group

---

# Summary

- Nodes linked via pointer references.
- Dynamic layout in memory heap.
- Insertions and deletions at the head are O(1) operation.
- No direct indexing. Linear traversal required.
