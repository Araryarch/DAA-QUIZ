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

export const solveAStar = (
  start: Position,
  end: Position,
  mazeGrid: Cell[][],
  size: number,
  heuristic: (a: Position, b: Position) => number,
) => {
  const openSet = new Set<string>([`${start.x},${start.y}`])
  const cameFrom = new Map<string, Position>()
  const gScore = new Map<string, number>()
  const fScore = new Map<string, number>()
  const visitedOrder: Position[] = []

  gScore.set(`${start.x},${start.y}`, 0)
  fScore.set(`${start.x},${start.y}`, heuristic(start, end))

  while (openSet.size > 0) {
    let current: string | null = null
    let lowestF = Infinity

    for (const key of openSet) {
      const f = fScore.get(key) ?? Infinity
      if (f < lowestF) {
        lowestF = f
        current = key
      }
    }

    if (!current) break
    const [cx, cy] = current.split(',').map(Number)
    visitedOrder.push({ x: cx, y: cy })

    if (cx === end.x && cy === end.y) {
      const path: Position[] = []
      let curr: string | null = current
      while (curr) {
        const [x, y] = curr.split(',').map(Number)
        path.unshift({ x, y })
        const prev = cameFrom.get(curr)
        curr = prev ? `${prev.x},${prev.y}` : null
      }
      return { path, visited: visitedOrder }
    }

    openSet.delete(current)
    const neighbors = getNeighbors({ x: cx, y: cy }, mazeGrid, size)
    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.x},${neighbor.y}`
      const tentativeG = (gScore.get(current) ?? Infinity) + 1
      if (tentativeG < (gScore.get(neighborKey) ?? Infinity)) {
        cameFrom.set(neighborKey, { x: cx, y: cy })
        gScore.set(neighborKey, tentativeG)
        fScore.set(neighborKey, tentativeG + heuristic(neighbor, end))
        if (!openSet.has(neighborKey)) {
          openSet.add(neighborKey)
        }
      }
    }
  }
  return { path: [], visited: visitedOrder }
}

export const solveBFS = (
  start: Position,
  end: Position,
  mazeGrid: Cell[][],
  size: number,
) => {
  const queue: { pos: Position; path: Position[] }[] = [
    { pos: start, path: [start] },
  ]
  const visited = new Set<string>()
  const visitedOrder: Position[] = []
  visited.add(`${start.x},${start.y}`)
  visitedOrder.push(start)

  while (queue.length > 0) {
    const { pos, path } = queue.shift()!
    if (pos.x === end.x && pos.y === end.y) {
      return { path, visited: visitedOrder }
    }
    const neighbors = getNeighbors(pos, mazeGrid, size)
    for (const neighbor of neighbors) {
      const key = `${neighbor.x},${neighbor.y}`
      if (!visited.has(key)) {
        visited.add(key)
        visitedOrder.push(neighbor)
        queue.push({ pos: neighbor, path: [...path, neighbor] })
      }
    }
  }
  return { path: [], visited: visitedOrder }
}

export const solveDFS = (
  start: Position,
  end: Position,
  mazeGrid: Cell[][],
  size: number,
) => {
  const stack: { pos: Position; path: Position[] }[] = [
    { pos: start, path: [start] },
  ]
  const visited = new Set<string>()
  const visitedOrder: Position[] = []
  visited.add(`${start.x},${start.y}`)
  visitedOrder.push(start)

  while (stack.length > 0) {
    const { pos, path } = stack.pop()!
    if (pos.x === end.x && pos.y === end.y) {
      return { path, visited: visitedOrder }
    }
    const neighbors = getNeighbors(pos, mazeGrid, size)
    for (const neighbor of neighbors) {
      const key = `${neighbor.x},${neighbor.y}`
      if (!visited.has(key)) {
        visited.add(key)
        visitedOrder.push(neighbor)
        stack.push({ pos: neighbor, path: [...path, neighbor] })
      }
    }
  }
  return { path: [], visited: visitedOrder }
}

export const solveDijkstra = (
  start: Position,
  end: Position,
  mazeGrid: Cell[][],
  size: number,
) => {
  const distances = new Map<string, number>()
  const previous = new Map<string, Position | null>()
  const unvisited = new Set<string>()
  const visitedOrder: Position[] = []

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (mazeGrid[y][x] !== 'wall') {
        const key = `${x},${y}`
        distances.set(key, Infinity)
        previous.set(key, null)
        unvisited.add(key)
      }
    }
  }

  const startKey = `${start.x},${start.y}`
  distances.set(startKey, 0)

  while (unvisited.size > 0) {
    let current: string | null = null
    let minDist = Infinity
    for (const key of unvisited) {
      const dist = distances.get(key)!
      if (dist < minDist) {
        minDist = dist
        current = key
      }
    }

    if (!current || minDist === Infinity) break
    unvisited.delete(current)
    const [cx, cy] = current.split(',').map(Number)
    visitedOrder.push({ x: cx, y: cy })

    if (cx === end.x && cy === end.y) {
      const path: Position[] = []
      let curr: string | null = current
      while (curr) {
        const [x, y] = curr.split(',').map(Number)
        path.unshift({ x, y })
        const prev = previous.get(curr)
        curr = prev ? `${prev.x},${prev.y}` : null
      }
      return { path, visited: visitedOrder }
    }

    const neighbors = getNeighbors({ x: cx, y: cy }, mazeGrid, size)
    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.x},${neighbor.y}`
      if (unvisited.has(neighborKey)) {
        const newDist = distances.get(current)! + 1
        if (newDist < distances.get(neighborKey)!) {
          distances.set(neighborKey, newDist)
          previous.set(neighborKey, { x: cx, y: cy })
        }
      }
    }
  }
  return { path: [], visited: visitedOrder }
}
