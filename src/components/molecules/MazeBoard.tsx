import { Cell } from '@/types/maze'
import { MazeCell } from '@/components/atoms'

interface MazeBoardProps {
  maze: Cell[][]
  gridSize: number
  cellSize: string
  selectedCharacterEmoji: string
  characterRotation: string
}

export const MazeBoard = ({
  maze,
  gridSize,
  cellSize,
  selectedCharacterEmoji,
  characterRotation,
}: MazeBoardProps) => (
  <div className="mb-6 flex justify-center">
    <div
      className="grid gap-0 border border-zinc-300 rounded-lg overflow-hidden shadow-sm bg-zinc-900"
      style={{
        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
        width: 'fit-content',
        maxWidth: '100%',
      }}
      role="img"
      aria-label="Maze game board"
    >
      {maze.map((row, y) =>
        row.map((cell, x) => (
          <MazeCell
            key={`${x}-${y}`}
            cellSize={cellSize}
            cellType={cell}
            emoji={selectedCharacterEmoji}
            rotation={characterRotation}
          />
        )),
      )}
    </div>
  </div>
)
