def dfsOfGraph(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visited = [False] * n
    result = []

    if n > 0:
        stack = [0]
        while stack:
            node = stack.pop()
            if visited[node]:
                continue
            visited[node] = True
            result.append(node)

            # Reverse so the first neighbor in adj[node] is popped next
            for neighbor in reversed(adj[node]):
                if not visited[neighbor]:
                    stack.append(neighbor)

    return result