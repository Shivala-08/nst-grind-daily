def dfsOfGraph(n, edges):
    # Build two-way adjacency list (skip self-loops u == v)
    adj = [[] for _ in range(n)]
    for u, v in edges:
        if u != v:
            adj[u].append(v)
            adj[v].append(u)

    visited = [False] * n  # Track already-visited nodes
    result = []  # Store DFS traversal order

    # Loop over all nodes to handle disconnected components too
    for start in range(n):
        if visited[start]:
            continue

        stack = [start]  # Iterative stack (avoids recursion limit)
        while stack:
            node = stack.pop()
            if visited[node]:  # Skip duplicates pushed earlier
                continue

            visited[node] = True
            result.append(node)

            # Reverse neighbors so first neighbor pops next (LIFO)
            for neighbor in reversed(adj[node]):
                if not visited[neighbor]:
                    stack.append(neighbor)

    return result