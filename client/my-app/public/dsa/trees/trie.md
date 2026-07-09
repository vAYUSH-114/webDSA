# Trie (Prefix Tree)

> Difficulty: Hard

---

## 📖 What is a Trie?

A **Trie** (derived from "retrieval") or **Prefix Tree** is a specialized search tree used to store and query associative structures, most commonly strings.

Unlike binary trees, individual nodes don't store key values. Instead, a node's path location specifies the associated key prefix:
```
       Root
      /    \
    'c'    'a'
    /        \
  'a'        'n'
  /            \
't'*           't'*
*(denotes word ending: "cat", "ant")
```

---

## Why use Tries?

- Fast search of dictionary words relative to character lengths rather than database sizes.
- Ideal matching engine for autocorrect autocomplete lookup features.
- Enables simple prefix-matching strategies.

---

## Node Structure in C++

```cpp
struct TrieNode {
    TrieNode* children[26];
    bool isEndOfWord;
    
    TrieNode() {
        isEndOfWord = false;
        for (int i = 0; i < 26; i++) {
            children[i] = nullptr;
        }
    }
};
```

---

# Operations

## Insertion

```cpp
void insert(TrieNode* root, string word) {
    TrieNode* curr = root;
    for (char ch : word) {
        int index = ch - 'a';
        if (curr->children[index] == nullptr) {
            curr->children[index] = new TrieNode();
        }
        curr = curr->children[index];
    }
    curr->isEndOfWord = true;
}
```

Time Complexity
```
O(L) // where L is the length of the word
```

---

## Search (Find exact word matching)

```cpp
bool search(TrieNode* root, string word) {
    TrieNode* curr = root;
    for (char ch : word) {
        int index = ch - 'a';
        if (curr->children[index] == nullptr) {
            return false;
        }
        curr = curr->children[index];
    }
    return curr->isEndOfWord;
}
```

Time Complexity
```
O(L)
```

---

## Prefix Search (StartsWith validation)

```cpp
bool startsWith(TrieNode* root, string prefix) {
    TrieNode* curr = root;
    for (char ch : prefix) {
        int index = ch - 'a';
        if (curr->children[index] == nullptr) {
            return false;
        }
        curr = curr->children[index];
    }
    return true;
}
```

Time Complexity
```
O(L)
```

---

# Time Complexity

For word length $L$:

| Operation | Complexity |
|-----------|------------|
| Insert Word | O(L) |
| Search Word | O(L) |
| Search Prefix | O(L) |

---

# Advantages

- Speed: Query times are tied to query lengths (O(L)), not the total count of stored words.
- Prefix Matching: Highly optimized for searching words sharing matching beginnings.
- Space efficiency for dataset subsets sharing overlapping prefixes.

---

# Disadvantages

- High memory footprints: Each character node allocates a full fixed-size pointer array matching potential alphabet characters (e.g., 26 pointers for lowercase letters).
- Complex to implement delete routines where dead unused subpaths must be cleaned up.

---

# Common Interview Questions

- Implement Trie (Prefix Tree)
- Design Add and Search Words Data Structure
- Word Search II
- Replace Words
- Longest Word in Dictionary

---

# Practice Problems

## Easy

- Longest Common Prefix (Can be implemented with Trie)

## Medium

- Implement Trie (Prefix Tree)
- Design Add and Search Words Data Structure
- Extra Characters in a String

## Hard

- Word Search II
- Stream of Characters

---

# Summary

- Character path sequences denote string keys.
- Quick lookup complexity is bounded only by search key lengths O(L).
- Excellent fit for autocompletes, dictionary parsing and prefix lookups.
