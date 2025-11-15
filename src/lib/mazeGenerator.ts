import { Cell, Position } from '@/types/maze'
import { generateClassicMaze, solveBFS } from './algorithms'
import { getGridSize } from './maze-utils'
import { GAME_CONFIG } from './gameConstants'

export interface GeneratedMazeResult {
  maze: Cell[][]
  playerPos: Position
  objectivePos: Position
  gridSize: number
}

export const generateSolvableMaze = (level: number): GeneratedMazeResult => {
  const gridSize = getGridSize(level)
  const playerPos = { x: 1, y: 1 }
  const objectivePos = { x: gridSize - 2, y: gridSize - 2 }

  let attempts = 0
  let isSolvable = false
  let newMaze: Cell[][] = []

  do {
    attempts++
    newMaze = generateClassicMaze(gridSize)

    if (newMaze[1][1] === 'wall') {
      newMaze[1][1] = 'empty'
    }
    if (newMaze[gridSize - 2][gridSize - 2] === 'wall') {
      newMaze[gridSize - 2][gridSize - 2] = 'empty'
    }

    const { path } = solveBFS(playerPos, objectivePos, newMaze, gridSize)
    isSolvable = path.length > 0

    if (attempts > GAME_CONFIG.MAZE_GENERATION_MAX_ATTEMPTS) {
      console.error(
        `Failed to generate a solvable maze after ${GAME_CONFIG.MAZE_GENERATION_MAX_ATTEMPTS} attempts.`,
      )
      break
    }
  } while (!isSolvable)

  newMaze[playerPos.y][playerPos.x] = 'player'
  newMaze[objectivePos.y][objectivePos.x] = 'objective'

  return {
    maze: newMaze,
    playerPos,
    objectivePos,
    gridSize,
  }
}

export const calculateScoreBonus = (level: number, moves: number): number => {
  const levelMultiplier = level
  const movesPenalty = Math.max(moves / 2, 0)
  return Math.max(
    Math.floor(GAME_CONFIG.BASE_SCORE_BONUS * levelMultiplier - movesPenalty),
    GAME_CONFIG.MIN_SCORE_BONUS,
  )
}
