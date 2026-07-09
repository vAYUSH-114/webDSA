# Binary Tree

> Difficulty: Medium

---

## 📖 What is a Binary Tree?

A **Binary Tree** is a non-linear, hierarchical data structure where each node has at most **two children**, typically referred to as the **left child** and the **right child**.

Visual Structure:
```
        1 (Root)
       / \
      2   3
     / \
    4   5
```

---

## Why use Trees / Binary Trees?

- Ideal for representing hierarchical relationships (like file directories or company structures).
- Backbone of efficient search structures (Binary Search Trees, Heaps).
- Enables recursive design solutions for complex search spaces.

---

## Node Structure in C++

```cpp
struct TreeNode {
    int data;
    TreeNode* left;
    TreeNode* right;
    
    TreeNode(int val) {
        data = val;
        left = nullptr;
        right = nullptr;
    }
};
```

---

## Types of Binary Trees

1. **Full Binary Tree**: Every node has 0 or 2 children.
2. **Complete Binary Tree**: All levels are completely filled except possibly the last level, matches left-to-right filling.
3. **Perfect Binary Tree**: All internal nodes have two children and all leaf nodes are at the same level.
4. **Balanced Binary Tree**: Height of left and right subtrees of any node differs by at most 1.

---

# Traversal Operations

Unlike linear layouts, trees can be traversed in multiple ways:

## 1. Depth First Search (DFS) Traversal
- **Inorder** (Left, Root, Right)
- **Preorder** (Root, Left, Right)
- **Postorder** (Left, Right, Root)

```cpp
// Example: Inorder Traversal
void inorder(TreeNode* root) {
    if (root == nullptr) return;
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}
```

Time Complexity
```
O(n)
```

---

## 2. Breadth First Search (BFS) / Level-Order Traversal
Traverse the tree level by level using a queue.

```cpp
void levelOrder(TreeNode* root) {
    if (root == nullptr) return;
    queue<TreeNode*> q;
    q.push(root);
    while(!q.empty()) {
        TreeNode* curr = q.front();
        q.pop();
        cout << curr->data << " ";
        if (curr->left) q.push(curr->left);
        if (curr->right) q.push(curr->right);
    }
}
```

Time Complexity
```
O(n)
```

---

# Time Complexity

| Operation | Average Case | Worst Case |
|-----------|--------------|------------|
| Traversal | O(N) | O(N) |
| Height Calculation | O(N) | O(N) |

---

# Advantages

- Hierarchical data mapping.
- High structural flexibility: recursive algorithms naturally map to tree nodes.
- Faster search/insertion routes compared to arrays when structured as a search tree.

---

# Disadvantages

- Node allocations require pointer overhead.
- Tree depth can become imbalanced, leading to degenerate tree structures resembling singly-linked lists (losing performance advantages).

---

# Common Interview Questions

- Height of Binary Tree
- Diameter of Binary Tree
- Balanced Binary Tree check
- Construct Binary Tree from Preorder and Inorder Traversal
- Low Common Ancestor (LCA) of a Binary Tree

---

# Practice Problems

## Easy

- Maximum Depth of Binary Tree
- Invert Binary Tree
- Same Tree

## Medium

- Binary Tree Level Order Traversal
- Lowest Common Ancestor of a Binary Tree
- Construct Binary Tree from Inorder and Postorder Traversal

## Hard

- Binary Tree Maximum Path Sum
- Serialize and Deserialize Binary Tree

---

# Summary

- Hierarchical node mapping with maximum of 2 children.
- Primary traversals: Preorder, Inorder, Postorder (DFS) and Level-order (BFS).
- Serves as the blueprint for search systems and heaps.
