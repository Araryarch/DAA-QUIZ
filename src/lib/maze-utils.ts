import { Cell, Position } from '@/types/maze'

export const getGridSize = (level: number) => {
  const raw = Math.min(13 + level * 2, 31)
  return raw % 2 === 1 ? raw : raw - 1
}

export const heuristic = (a: Position, b: Position): number => {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y)
}

export const getNeighbors = (
  pos: Position,
  mazeGrid: Cell[][],
  localGridSize: number,
) => {
  const neighbors: Position[] = []
  const directions = [
    { dx: 0, dy: -1 },
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
  ]

  for (const dir of directions) {
    const nx = pos.x + dir.dx
    const ny = pos.y + dir.dy
    if (
      nx >= 0 &&
      nx < localGridSize &&
      ny >= 0 &&
      ny < localGridSize &&
      mazeGrid[ny][nx] !== 'wall'
    ) {
      neighbors.push({ x: nx, y: ny })
    }
  }
  return neighbors
}
