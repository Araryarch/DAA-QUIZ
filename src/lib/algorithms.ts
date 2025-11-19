import { Cell, Position } from '@/types/maze'
import { getNeighbors } from './maze-utils'

export const generateClassicMaze = (size: number) => {
  const newMaze: Cell[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill('wall' as Cell))
  const stack: Position[] = []
  const visited = new Set<string>()
  const start = { x: 1, y: 1 }
  stack.push(start)
  visited.add(`${start.x},${start.y}`)
  newMaze[start.y][start.x] = 'empty'

  const directions = [
    { dx: 0, dy: -2 },
    { dx: 2, dy: 0 },
    { dx: 0, dy: 2 },
    { dx: -2, dy: 0 },
  ]

  while (stack.length > 0) {
    const current = stack[stack.length - 1]
    const neighbors: { pos: Position; wall: Position }[] = []

    for (const dir of directions) {
      const nx = current.x + dir.dx
      const ny = current.y + dir.dy
      if (
        nx > 0 &&
        nx < size - 1 &&
        ny > 0 &&
        ny < size - 1 &&
        !visited.has(`${nx},${ny}`)
      ) {
        neighbors.push({
          pos: { x: nx, y: ny },
          wall: { x: current.x + dir.dx / 2, y: current.y + dir.dy / 2 },
        })
      }
    }

    if (neighbors.length > 0) {
      const chosen = neighbors[Math.floor(Math.random() * neighbors.length)]
      newMaze[chosen.wall.y][chosen.wall.x] = 'empty'
      newMaze[chosen.pos.y][chosen.pos.x] = 'empty'
      visited.add(`${chosen.pos.x},${chosen.pos.y}`)
      stack.push(chosen.pos)
    } else {
      stack.pop()
    }
  }
  return newMaze
}

export const solveDFS = (
  start: Position,
  end: Position,
  mazeGrid: Cell[][],
  size: number,
) => {
  const stack: Position[] = [start]
  const visited = new Set<string>([`${start.x},${start.y}`])
  const parent = new Map<string, Position | null>()
  const visitedOrder: Position[] = [start]

  parent.set(`${start.x},${start.y}`, null)

  while (stack.length > 0) {
    const pos = stack.pop()!

    if (pos.x === end.x && pos.y === end.y) {
      // Reconstruct path
      const path: Position[] = []
      let curr: string | null = `${end.x},${end.y}`
      while (curr) {
        const [x, y] = curr.split(',').map(Number)
        path.unshift({ x, y })
        const prev = parent.get(curr)
        curr = prev ? `${prev.x},${prev.y}` : null
      }
      return { path, visited: visitedOrder }
    }

    const neighbors = getNeighbors(pos, mazeGrid, size)
    for (const neighbor of neighbors) {
      const key = `${neighbor.x},${neighbor.y}`
      if (!visited.has(key)) {
        visited.add(key)
        visitedOrder.push(neighbor)
        parent.set(key, pos)
        stack.push(neighbor)
      }
    }
  }
  return { path: [], visited: visitedOrder }
}