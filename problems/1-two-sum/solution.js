/**
 * Problem: Two Sum
 * Link: https://leetcode.com/problems/two-sum/
 * Pattern: Hash Map + Complement
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

'use strict';

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Step 1: Create map (value -> index)
  const map = {};

  // Step 2: Loop through all values
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const remaining = target - num;   // complement

    // Step 3: Check if complement exists
    if (map.hasOwnProperty(remaining)) {
      return [map[remaining], i];
    }

    // Step 4: Save current number in map
    map[num] = i;
  }

  return []; // no solution (not needed on LeetCode)
}

module.exports = { twoSum };

// Quick manual test
if (require.main === module) {
  console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
}
