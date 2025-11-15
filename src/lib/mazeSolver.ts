import { Algorithm, Position, Cell } from '@/types/maze'
import { solveAStar, solveBFS, solveDFS, solveDijkstra } from './algorithms'
import { heuristic } from './maze-utils'

export interface SolveResult {
  path: Position[]
  visited: Position[]
}

export const solveMaze = (
  algorithm: Algorithm,
  playerPos: Position,
  objectivePos: Position,
  maze: Cell[][],
  gridSize: number,
): SolveResult => {
  switch (algorithm) {
    case 'dfs':
      return solveDFS(playerPos, objectivePos, maze, gridSize)
    case 'bfs':
      return solveBFS(playerPos, objectivePos, maze, gridSize)
    case 'dijkstra':
      return solveDijkstra(playerPos, objectivePos, maze, gridSize)
    case 'astar':
      return solveAStar(playerPos, objectivePos, maze, gridSize, heuristic)
    default:
      return { path: [], visited: [] }
  }
}
