'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { Position, Cell } from '@/types/maze'
import useMazeStore, { characters } from '@/stores/mazeStore'
import { solveMaze } from '@/lib/mazeSolver'
import {
  GAME_CONFIG,
  getCellSizeClass,
  DIRECTION_ROTATION_MAP,
} from '@/lib/gameConstants'
import {
  GameHeader,
  MazeBoard,
  MobileControls,
  LevelComplete,
} from '@/components/molecules'
import {
  CharacterSelector,
  PathfindingControls,
  ControlsInfo,
  AlgorithmInfo,
  GameControls,
} from '@/components/organisms'

const MazeGame = () => {
  const [isHydrated, setIsHydrated] = useState(false)

  const level = useMazeStore((state) => state.level)
  const gridSize = useMazeStore((state) => state.gridSize)
  const maze = useMazeStore((state) => state.maze)
  const score = useMazeStore((state) => state.score)
  const moves = useMazeStore((state) => state.moves)
  const gameWon = useMazeStore((state) => state.gameWon)
  const showSolution = useMazeStore((state) => state.showSolution)
  const selectedAlgorithm = useMazeStore((state) => state.selectedAlgorithm)
  const solutionPath = useMazeStore((state) => state.solutionPath)
  const isAnimating = useMazeStore((state) => state.isAnimating)
  const selectedCharacter = useMazeStore((state) => state.selectedCharacter)
  const direction = useMazeStore((state) => state.direction)

  useEffect(() => {
    setIsHydrated(true)

    const state = useMazeStore.getState()
    if (!state.maze || state.maze.length === 0) {
      state.initializeGame()
    }
  }, [])

  const animatePathfinding = useCallback(
    (visited: Position[], path: Position[]) => {
      const state = useMazeStore.getState()
      state.setIsAnimating(true)

      const newMaze: Cell[][] = state.maze.map((row) => [...row])
      const { playerPos: currentPlayerPos, objectivePos: currentObjectivePos } =
        state
      let visitedIndex = 0
      let pathIndex = 1

      const animateVisited = () => {
        if (visitedIndex < visited.length) {
          const pos = visited[visitedIndex]
          const cellType = newMaze[pos.y][pos.x]
          if (
            cellType === 'empty' &&
            !(pos.x === currentPlayerPos.x && pos.y === currentPlayerPos.y) &&
            !(
              pos.x === currentObjectivePos.x && pos.y === currentObjectivePos.y
            )
          ) {
            newMaze[pos.y][pos.x] = 'visited'
          }
          state.setMaze(newMaze.map((row) => [...row]))
          visitedIndex++
          setTimeout(animateVisited, GAME_CONFIG.ANIMATION_DELAY_VISITED)
        } else {
          animatePath()
        }
      }

      const animatePath = () => {
        if (pathIndex < path.length - 1) {
          const pos = path[pathIndex]
          const cellType = newMaze[pos.y][pos.x]
          if (cellType === 'visited' || cellType === 'empty') {
            newMaze[pos.y][pos.x] = 'path'
          }
          state.setMaze(newMaze.map((row) => [...row]))
          pathIndex++
          setTimeout(animatePath, GAME_CONFIG.ANIMATION_DELAY_PATH)
        } else {
          state.setIsAnimating(false)
          state.setShowSolution(true)
        }
      }

      animateVisited()
    },
    [],
  )

  const showSolutionPath = useCallback(() => {
    const state = useMazeStore.getState()
    const { playerPos, objectivePos, maze, gridSize, selectedAlgorithm } = state

    const result = solveMaze(
      selectedAlgorithm,
      playerPos,
      objectivePos,
      maze,
      gridSize,
    )

    state.setSolutionPath(result.path)
    animatePathfinding(result.visited, result.path)
  }, [animatePathfinding])

  const getCharacterRotation = useCallback(() => {
    return DIRECTION_ROTATION_MAP[direction] || ''
  }, [direction])

  const cellSize = getCellSizeClass(gridSize)

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const state = useMazeStore.getState()

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault()
          state.movePlayer(0, -1)
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault()
          state.movePlayer(0, 1)
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault()
          state.movePlayer(-1, 0)
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault()
          state.movePlayer(1, 0)
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  if (!isHydrated || !maze || maze.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-zinc-600">Loading maze...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Main Game Area */}
            <div className="flex-1 p-4 sm:p-6">
              <GameHeader
                title="Maze Quest"
                level={level}
                score={score}
                moves={moves}
                gridSize={gridSize}
              />

              <MazeBoard
                maze={maze}
                gridSize={gridSize}
                cellSize={cellSize}
                selectedCharacterEmoji={selectedCharacter.emoji}
                characterRotation={getCharacterRotation()}
              />

              <MobileControls
                onMoveUp={() => useMazeStore.getState().movePlayer(0, -1)}
                onMoveDown={() => useMazeStore.getState().movePlayer(0, 1)}
                onMoveLeft={() => useMazeStore.getState().movePlayer(-1, 0)}
                onMoveRight={() => useMazeStore.getState().movePlayer(1, 0)}
              />

              {gameWon && (
                <LevelComplete
                  moves={moves}
                  onContinue={() => useMazeStore.getState().nextLevel()}
                />
              )}

              <GameControls
                onNewMaze={() => useMazeStore.getState().initializeGame()}
                onReset={() => useMazeStore.getState().resetGame()}
              />
            </div>

            {/* Sidebar Controls */}
            <div className="lg:w-80 bg-zinc-50 border-t lg:border-t-0 lg:border-l border-zinc-200">
              <div className="p-4 sm:p-6 space-y-6">
                <CharacterSelector
                  characters={characters}
                  selectedCharacterId={selectedCharacter.id}
                  onSelectCharacter={(char) =>
                    useMazeStore.getState().setSelectedCharacter(char)
                  }
                />

                <div className="border-t border-zinc-200 pt-4">
                  <PathfindingControls
                    selectedAlgorithm={selectedAlgorithm}
                    showSolution={showSolution}
                    isAnimating={isAnimating}
                    gameWon={gameWon}
                    solutionPath={solutionPath}
                    onAlgorithmChange={(algo) =>
                      useMazeStore.getState().setSelectedAlgorithm(algo)
                    }
                    onShowSolution={showSolutionPath}
                    onHideSolution={() =>
                      useMazeStore.getState().hideSolution()
                    }
                  />
                </div>

                <div className="border-t border-zinc-200 pt-4">
                  <ControlsInfo />
                </div>

                <div className="border-t border-zinc-200 pt-4">
                  <AlgorithmInfo />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MazeGame
