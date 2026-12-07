def lengthOfLIS(nums: list[int]) -> int:
    if not nums:
        return 0

    n = len(nums)
    # dp[i] = length of the longest strictly increasing subsequence
    # that ends at index i (and includes nums[i]).
    dp = [1] * n

    for i in range(n):
        for j in range(i):
            # Strict inequality (`<`) ensures duplicates are not included
            # in a strictly increasing subsequence.
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)