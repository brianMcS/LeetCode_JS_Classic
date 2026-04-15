// Given a string, return the length of the longest substring without
// repeating characters.
// --- Example
// lengthOfLongestSubstring("abcabcbb") --> 3 since length of "abc"
// lengthOfLongestSubstring("bbbbb") --> 1 since length of "b"

function lengthOfLongestSubstring(s) {
    let lastSeen = new Map();
    let windowsStart = 0;
    let maxLength = 0;
    

    for(let i = 0; i < s.length; i++){
        const endChar = s[i];

        if(lastSeen[endChar] >= windowsStart){
            windowsStart = lastSeen[endChar] + 1;
        }

        lastSeen[endChar] = i;
        maxLength = Math.max(maxLength, i - windowsStart + 1);

    }
    return maxLength;

}

module.exports = lengthOfLongestSubstring;
