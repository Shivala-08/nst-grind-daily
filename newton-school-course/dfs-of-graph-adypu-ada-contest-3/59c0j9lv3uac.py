def dfsOfGraph(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        if u != v:
            adj[u].append(v)
            adj[v].append(u)

    visited = [False] * n
    result = []

    for start in range(n):
        if visited[start]:
            continue

        stack = [start]
        while stack:
            node = stack.pop()
            if visited[node]:
                continue
            visited[node] = True
            result.append(node)

            for neighbor in reversed(adj[node]):
                if not visited[neighbor]:
                    stack.append(neighbor)

    return result