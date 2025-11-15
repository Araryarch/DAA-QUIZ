'use client'

import { create } from 'zustand'
import { Algorithm, Cell, Direction, Position } from '@/types/maze'
import { generateSolvableMaze, calculateScoreBonus } from '@/lib/mazeGenerator'

export type Character = {
  id: string
  emoji: string
  name: string
}

export const characters: Character[] = [
  { id: 'robot', emoji: '🤖', name: 'Robot' },
  { id: 'knight', emoji: '⚔️', name: 'Knight' },
  { id: 'wizard', emoji: '🧙', name: 'Wizard' },
  { id: 'ninja', emoji: '🥷', name: 'Ninja' },
  { id: 'alien', emoji: '👽', name: 'Alien' },
  { id: 'ghost', emoji: '👻', name: 'Ghost' },
]

interface MazeState {
  level: number
  gridSize: number
  maze: Cell[][]
  playerPos: Position
  objectivePos: Position

  score: number
  moves: number
  gameWon: boolean

  showSolution: boolean
  selectedAlgorithm: Algorithm
  solutionPath: Position[]
  isAnimating: boolean
  selectedCharacter: Character
  direction: Direction
  isInitialized: boolean

  initializeGame: () => void
  movePlayer: (dx: number, dy: number) => void
  nextLevel: () => void
  resetGame: () => void
  setSelectedCharacter: (character: Character) => void
  setSelectedAlgorithm: (algorithm: Algorithm) => void
  hideSolution: () => void
  setSolutionPath: (path: Position[]) => void
  setIsAnimating: (isAnimating: boolean) => void
  setMaze: (maze: Cell[][]) => void
  setShowSolution: (showSolution: boolean) => void
}

const useMazeStore = create<MazeState>((set, get) => ({
  level: 1,
  gridSize: 0,
  maze: [],
  playerPos: { x: 1, y: 1 },
  objectivePos: { x: 11, y: 11 },
  score: 0,
  moves: 0,
  gameWon: false,
  showSolution: false,
  selectedAlgorithm: 'astar',
  solutionPath: [],
  isAnimating: false,
  selectedCharacter: characters[0],
  direction: 'right' as Direction,
  isInitialized: false,

  initializeGame: () => {
    const level = get().level
    const { maze, playerPos, objectivePos, gridSize } =
      generateSolvableMaze(level)

    set({
      gridSize,
      maze,
      playerPos,
      objectivePos,
      moves: 0,
      gameWon: false,
      showSolution: false,
      solutionPath: [],
    })
  },

  movePlayer: (dx: number, dy: number) => {
    const state = get()

    if (state.gameWon || state.isAnimating) return

    const { playerPos, maze, gridSize, objectivePos, showSolution } = state
    const newX = playerPos.x + dx
    const newY = playerPos.y + dy

    if (
      newX < 0 ||
      newX >= gridSize ||
      newY < 0 ||
      newY >= gridSize ||
      maze[newY][newX] === 'wall'
    )
      return

    let newDirection: Direction = state.direction
    if (dx > 0) newDirection = 'right'
    else if (dx < 0) newDirection = 'left'
    else if (dy > 0) newDirection = 'down'
    else if (dy < 0) newDirection = 'up'

    const newMaze = maze.map((row) => [...row])
    newMaze[playerPos.y][playerPos.x] =
      showSolution && newMaze[playerPos.y][playerPos.x] === 'player'
        ? 'path'
        : 'empty'
    newMaze[newY][newX] = 'player'

    set({
      maze: newMaze,
      playerPos: { x: newX, y: newY },
      moves: state.moves + 1,
      direction: newDirection,
    })

    if (newX === objectivePos.x && newY === objectivePos.y) {
      const bonus = calculateScoreBonus(state.level, state.moves)
      set({
        score: state.score + bonus,
        gameWon: true,
        level: state.level + 1,
      })
    }
  },

  nextLevel: () => {
    get().initializeGame()
  },

  resetGame: () => {
    set({ score: 0, level: 1 })
    get().initializeGame()
  },

  setSelectedCharacter: (character: Character) => {
    set({ selectedCharacter: character })
  },

  setSelectedAlgorithm: (algorithm: Algorithm) => {
    set({ selectedAlgorithm: algorithm })
  },

  hideSolution: () => {
    const state = get()
    const newMaze = state.maze.map((row) =>
      row.map((cell) =>
        cell === 'path' || cell === 'visited' ? 'empty' : cell,
      ),
    )

    newMaze[state.playerPos.y][state.playerPos.x] = 'player'
    newMaze[state.objectivePos.y][state.objectivePos.x] = 'objective'

    set({ maze: newMaze, showSolution: false, solutionPath: [] })
  },

  setSolutionPath: (path: Position[]) => {
    set({ solutionPath: path })
  },

  setIsAnimating: (isAnimating: boolean) => {
    set({ isAnimating })
  },

  setMaze: (maze: Cell[][]) => {
    set({ maze })
  },

  setShowSolution: (showSolution: boolean) => {
    set({ showSolution })
  },
}))

export default useMazeStore
