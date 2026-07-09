# Binary Search Tree (BST)

> Difficulty: Medium

---

## 📖 What is a Binary Search Tree?

A **Binary Search Tree (BST)** is a variant binary tree with a strict ordering layout:
1. The **left subtree** of a node contains values only **less than** the node's data.
2. The **right subtree** of a node contains values only **greater than** the node's data.
3. Left and right subtrees must also be binary search trees.

Visual Structure:
```
        8
       / \
      3   10
     / \    \
    1   6    14
```

---

## Why use BSTs?

- Speeds up lookup operations: divides search space by half at each step (for balanced trees).
- Inorder traversal of a BST yields elements in sorted order.
- Dynamically maintains sorted order of elements.

---

# Operations

## Search

```cpp
TreeNode* search(TreeNode* root, int key) {
    if (root == nullptr || root->data == key)
        return root;
    
    if (key < root->data)
        return search(root->left, key);
        
    return search(root->right, key);
}
```

Time Complexity
```
O(h) // where h is height of BST. O(log n) if balanced, O(n) if skewed.
```

---

## Insertion

```cpp
TreeNode* insert(TreeNode* root, int key) {
    if (root == nullptr) return new TreeNode(key);
    
    if (key < root->data)
        root->left = insert(root->left, key);
    else if (key > root->data)
        root->right = insert(root->right, key);
        
    return root;
}
```

Time Complexity
```
O(h)
```

---

## Deletion

Deletion is trickier and handles three cases:
1. Node is a leaf: Simply delete it.
2. Node has only one child: Copy child to node and delete child.
3. Node has two children: Find inorder successor (smallest element in right subtree), copy its value, delete successor node.

```cpp
TreeNode* findMin(TreeNode* node) {
    TreeNode* current = node;
    while (current && current->left != nullptr)
        current = current->left;
    return current;
}

TreeNode* deleteNode(TreeNode* root, int key) {
    if (root == nullptr) return root;

    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        // Node with only one child or no child
        if (root->left == nullptr) {
            TreeNode* temp = root->right;
            delete root;
            return temp;
        } else if (root->right == nullptr) {
            TreeNode* temp = root->left;
            delete root;
            return temp;
        }

        // Node with two children: Get inorder successor
        TreeNode* temp = findMin(root->right);
        root->data = temp->data;
        root->right = deleteNode(root->right, temp->data);
    }
    return root;
}
```

Time Complexity
```
O(h)
```

---

# Time Complexity

For $N$ elements:

| Operation | Average Case (Balanced) | Worst Case (Skewed) |
|-----------|------------------------|---------------------|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |

---

# Advantages

- Provides an efficient way to keep data sorted.
- Search/Insert/Delete runs in O(log N) under optimal conditions.
- Flexible capacity management.

---

# Disadvantages

- Unbalanced insertion sequences (e.g. sorted sequence 1, 2, 3...) degrade the tree into a skewed structure, resulting in O(N) operations.
- Balancing logic requires advanced tree constructs like AVL Trees or Red-Black Trees.

---

# Common Interview Questions

- Check if a Binary Tree is BST
- Lowest Common Ancestor in a BST
- Kth Smallest Element in a BST
- Convert Sorted Array to Balanced BST
- Inorder Successor in BST

---

# Practice Problems

## Easy

- Search in a Binary Search Tree
- Convert Sorted Array to Binary Search Tree

## Medium

- Validate Binary Search Tree
- Insert into a Binary Search Tree
- Delete Node in a BST
- Kth Smallest Element in a BST

## Hard

- Recover Binary Search Tree

---

# Summary

- BST ordering: left < key < right.
- Inorder traversal generates sorted outputs.
- Operation efficiency scales directly with tree height: O(log n) when balanced, degrading to O(n) if skewed.
