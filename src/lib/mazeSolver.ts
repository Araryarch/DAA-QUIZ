import { Algorithm, Position, Cell } from '@/types/maze'
import { solveDFS } from './algorithms'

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
  return solveDFS(playerPos, objectivePos, maze, gridSize)  
}
