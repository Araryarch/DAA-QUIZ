import { Algorithm, Position } from '@/types/maze'
import { ActionButton } from '@/components/atoms'

interface PathfindingControlsProps {
  selectedAlgorithm: Algorithm
  showSolution: boolean
  isAnimating: boolean
  gameWon: boolean
  solutionPath: Position[]
  onAlgorithmChange: (algorithm: Algorithm) => void
  onShowSolution: () => void
  onHideSolution: () => void
}

export const PathfindingControls = ({
  selectedAlgorithm,
  showSolution,
  isAnimating,
  gameWon,
  solutionPath,
  onAlgorithmChange,
  onShowSolution,
  onHideSolution,
}: PathfindingControlsProps) => (
  <div>
    <h3 className="text-sm font-medium text-zinc-900 mb-3">Pathfinding</h3>

    <select
      value={selectedAlgorithm}
      onChange={(e) => onAlgorithmChange(e.target.value as Algorithm)}
      className="w-full px-3 py-2 bg-white border border-zinc-300 rounded-lg text-sm text-zinc-700 mb-3 focus:outline-none focus:ring-2 focus:ring-zinc-900"
      disabled={showSolution || isAnimating}
      aria-label="Select pathfinding algorithm"
    >
      <option value="astar">A* Algorithm</option>
      <option value="bfs">Breadth-First Search</option>
      <option value="dijkstra">Dijkstra&apos;s Algorithm</option>
      <option value="dfs">Depth-First Search</option>
    </select>

    <div className="space-y-2">
      {!showSolution ? (
        <ActionButton
          variant="primary"
          disabled={gameWon || isAnimating}
          onClick={onShowSolution}
        >
          Show Solution
        </ActionButton>
      ) : (
        <ActionButton
          variant="secondary"
          disabled={isAnimating}
          onClick={onHideSolution}
        >
          Hide Solution
        </ActionButton>
      )}
      {showSolution && solutionPath.length > 0 && (
        <div className="text-center text-sm text-zinc-600 py-2 bg-white rounded-lg border border-zinc-200">
          Optimal path:{' '}
          <span className="font-medium text-zinc-900">
            {solutionPath.length - 1}
          </span>{' '}
          steps
        </div>
      )}
    </div>
  </div>
)
