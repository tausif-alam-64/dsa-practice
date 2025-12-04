# Two Sum

**Link:** https://leetcode.com/problems/two-sum/  
**Pattern:** Hash Map + Complement  
**Difficulty:** Easy  
**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

## 🔍 Problem Summary  
Given an array and a target, return the indices of **two numbers** that add up to the target.

---

## 🧠 Intuition (Why this works)  
- For every number, we need another number to reach the target.  
- That “missing number” = **complement** = `target - num`.  
- If we have seen that complement earlier, we found the answer.  
- A hash map stores previously seen numbers for **instant lookup** (O(1)).

---

## ✏️ Approach  
1. Create an empty hash map (`value → index`).  
2. Loop through the array:  
   - Calculate complement = `target - current number`  
   - If complement exists in map → return indices  
   - Else store current number in map  
3. No pair → return empty list

---

## 🧮 Example  
`nums = [2, 7, 11, 15], target = 9`

| i | num | complement | map before | result |
|---|-----|------------|------------|--------|
| 0 | 2   | 7          | {}         | add 2→0 |
| 1 | 7   | 2          | {2: 0}     | found → [0,1] |

---

## 💡 Code  
See `solution.js`.

---

## 🗒 Notes  
- Works in O(n) time  
- Map allows instant search  
- Most common interview question  
