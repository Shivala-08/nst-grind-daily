def coinChange(amount: int) -> int:
    denominations = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1]
    count = 0

    for coin in denominations:
        if amount == 0:
            break
        count += amount // coin
        amount %= coin

    return count