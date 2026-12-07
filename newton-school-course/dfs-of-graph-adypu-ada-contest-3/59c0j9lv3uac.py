import sys

# Increase recursion limit for deep/skewed graphs up to n = 10^5
sys.setrecursionlimit(200000)


def dfsOfGraph(n, edges):
    # Build adjacency list for an undirected graph
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visited = [False] * n
    result = []

    def dfs(node):
        visited[node] = True
        result.append(node)
        for neighbor in adj[node]:
            if not visited[neighbor]:
                dfs(neighbor)

    # Start traversal from node 0 (as shown in the example)
    if n > 0:
        dfs(0)

    return result