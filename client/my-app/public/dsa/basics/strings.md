# Strings

> Difficulty: Easy

---

## 📖 What is a String?

A **string** is a sequence of characters. In C++, a string can be represented either as a C-style string (character array) or as an object of the `std::string` class (recommended for safety and convenience).

Example:
```
Index:  0   1   2   3   4   5
Value: 'H' 'e' 'l' 'l' 'o' '\0'
```
*Note: C-style strings end with a special null character `\0` to denote the end of the string.*

---

## Why use Strings?

- Used to manipulate textual data.
- Built-in dynamic sizing (with `std::string`).
- Broad collection of helper methods (length, substring, concatenation, finding/replacing characters).

---

## Declaration in C++

```cpp
// C-style string
char str1[] = "Hello"; 

// C++ std::string
#include <string>
std::string str2 = "Hello World";
```

---

## Memory Representation

```
Address   Value
1000   →  'H' (char)
1001   →  'e' (char)
1002   →  'l' (char)
1003   →  'l' (char)
1004   →  'o' (char)
1005   →  '\0' (Null terminator for C-style)
```
Each standard character occupies 1 byte of memory, stored contiguous.

---

# Operations

## Traversal

```cpp
for(int i = 0; i < str.length(); i++) {
    cout << str[i] << " ";
}
```

Time Complexity
```
O(n)
```

---

## Access

```cpp
char ch = str[2]; // or str.at(2)
```

Time Complexity
```
O(1)
```

---

## Concatenation

```cpp
std::string first = "Hello ";
std::string second = "World";
std::string result = first + second;
```

Time Complexity
```
O(n + m) // where n and m are the lengths of the strings
```

---

## Substring Generation

```cpp
std::string sub = str.substr(1, 3); // extract 3 characters starting from index 1
```

Time Complexity
```
O(len) // where len is length of substring
```

---

# Time Complexity

| Operation | Complexity |
|-----------|------------|
| Access / Modify Index | O(1) |
| Length / Size | O(1) |
| Concatenation | O(n + m) |
| Search (find) | O(n) |

---

# Advantages

- Safe dynamic memory management inside `std::string`.
- Rich standard library support (sorting, reversing, regex integration).
- Direct access support via index operator `[]`.

---

# Disadvantages

- Direct modification (insert/delete in middle) takes linear time due to character shifting.
- Reallocation overhead when string grows past capacity.

---

# Common Interview Questions

- Reverse a String
- Check if Palindrome
- Anagram Detection
- Longest Substring Without Repeating Characters
- Find First Non-Repeating Character
- String Compression
- String to Integer (atoi)

---

# Practice Problems

## Easy

- Valid Palindrome
- Valid Anagram
- Reverse String

## Medium

- Longest Palitndromic Substring
- Group Anagrams
- Longest Substring Without Repeating Characters

## Hard

- Minimum Window Substring

---

# Summary

- C++ strings are sequence of characters wrapper.
- Contiguous storage under the hood.
- Dynamic resizing done automatically.
- O(1) index access but O(n) modification in middle.
