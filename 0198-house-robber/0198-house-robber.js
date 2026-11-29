/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
    if (nums.length === 1) return nums[0];
    const dp = Array(nums.length).fill(0);

    dp[0] = nums[0];
    dp[1] = nums[1];

    for (let i = 2; i < dp.length; i++) {
        let max = 0;
        for (let j = 0; j < i - 1; j++) {
            max = Math.max(max, dp[j] + nums[i]);
        }
        dp[i] = max;
    }

    // console.log(dp)

    return Math.max(...dp);
};