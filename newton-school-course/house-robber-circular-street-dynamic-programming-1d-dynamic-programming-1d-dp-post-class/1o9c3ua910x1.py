import sys


def rob_linear(houses: list[int], left: int, right: int) -> int:
    prev2 = 0  # max money up to i - 2
    prev1 = 0  # max money up to i - 1
    for i in range(left, right + 1):
        curr = max(prev1, prev2 + houses[i])
        prev2 = prev1
        prev1 = curr
    return prev1


def solve() -> None:
    data = sys.stdin.read().split()
    if not data:
        return

    n = int(data[0])
    nums = [int(x) for x in data[1 : 1 + n]]

    if n == 1:
        print(nums[0])
        return

    ans = max(rob_linear(nums, 0, n - 2), rob_linear(nums, 1, n - 1))
    print(ans)


if __name__ == "__main__":
    solve()