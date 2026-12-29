// #region 4 -- Dec 28, 2026
/**
 * @param {string[]} strs
 * @return {string}
 */

// Time Complexity: O(n) - where n is the number of characters in the first string. Worst case scenario the entire first string is the prefix so we must traverse the entire string.
// Space Complexity: O(1) -- we are traversing the strings in place. 
var longestCommonPrefix = function(strs){
    if (!strs || strs.length === 0) return "";
    for (let i = 0; i < strs[0].length; i++){
        for(const s of strs){
            if(s[i] !== strs[0][i])
            return s.slice(0,i);
        }
    }
    return strs[0];
}

// #endregion 
]
// #region 3 -- August 28, 2026
/**
 * @param {string[]} strs
 * @return {string}
 */

// Time Complexity: O(n) - where n is the number of characters in the first string. Worst case scenario the entire first string is the prefix so we must traverse the entire thing.
// Space Complexity: O(1) - we are traversing the strings in place
var longestCommonPrefix = function (strs) {
  if (!strs || strs.length === 0) return "";
  for (let i = 0; i < strs[0].length; i++) {
    for (const s of strs) {
      if (s[i] !== strs[0][i]) return s.slice(0, i);
    }
  }
  return strs[0]; // we reached the end of the first string. so the entire first string is the common prefix.
};

// #endregion

// #region 2 -- July 16, 2026
/**
 * @param {string[]} strs
 * @return {string}
 */
// Time Complexity: O(m x n) where m is the length of the shortest prefix, and n is the number of strings in the array. We traverse through that string and compare it to all others. In the worst case all words are the same so we traverse through them all.
// Space Complexity: O(1) - we are traversing through the arrays in place. Although we return a new object with slice we generally don't count things that are returned towards auxiliary memory.
var longestCommonPrefix = function (strs) {
  if (!strs || strs.length === 0) return ""; // constraints technically already covers this tho. But error handling.

  for (let i = 0; i < strs[0].length; i++) {
    for (let s of strs) {
      if (i === s.length || s[i] !== strs[0][i]) {
        return s.slice(0, i);
      }
    }
  }
  return strs[0]; // The entire first string is the common prefix
};

// #endregion

// #region 1 -- April 9, 2026
/**
 * @param {string[]} strs
 * @return {string}
 */

// Time Complexity: O(n * m)
// Space Complexity: O(1)
var longestCommonPrefix = function (strs) {
  for (let i = 0; i < strs[0].length; i++) {
    for (let s of strs) {
      if (i === s.length || s[i] !== strs[0][i]) {
        return s.slice(0, i);
      }
    }
  }
  return strs[0];
};

//#endregion
