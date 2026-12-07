from collections import deque


def bfsOfGraph(n: int, edges: list[list[int]], src: int) -> list[int]:
  # Build adjacency list for an undirected graph with vertices 0 .. n-1
  adj = [[] for _ in range(n)]
  for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)

  visited = [False] * n
  queue = deque([src])
  visited[src] = True
  traversal = []

  while queue:
    curr = queue.popleft()
    traversal.append(curr)

    for neighbor in adj[curr]:
      if not visited[neighbor]:
        visited[neighbor] = True
        queue.append(neighbor)

  return traversal