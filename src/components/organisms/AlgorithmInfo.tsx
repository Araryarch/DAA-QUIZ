export const AlgorithmInfo = () => (
  <div>
    <h3 className="text-sm font-medium text-zinc-900 mb-3">About Algorithms</h3>
    <div className="space-y-2 text-xs text-zinc-600 leading-relaxed">
      <p>
        <span className="font-medium text-zinc-700">A*</span> — Optimal
        pathfinding with heuristic guidance
      </p>
      <p>
        <span className="font-medium text-zinc-700">BFS</span> — Guarantees
        shortest path by exploring level by level
      </p>
      <p>
        <span className="font-medium text-zinc-700">Dijkstra</span> — Finds
        optimal path with uniform cost
      </p>
      <p>
        <span className="font-medium text-zinc-700">DFS</span> — Explores deeply
        first, may not find shortest path
      </p>
    </div>
  </div>
)
