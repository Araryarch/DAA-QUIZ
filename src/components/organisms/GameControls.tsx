import { ActionButton } from '@/components/atoms'

interface GameControlsProps {
  onNewMaze: () => void
  onReset: () => void
}

export const GameControls = ({ onNewMaze, onReset }: GameControlsProps) => (
  <div className="flex gap-2 flex-wrap" role="group" aria-label="Game controls">
    <ActionButton
      variant="secondary"
      onClick={onNewMaze}
      aria-label="Generate new maze"
    >
      New Maze
    </ActionButton>
    <ActionButton
      variant="secondary"
      onClick={onReset}
      aria-label="Reset game to level 1"
    >
      Reset
    </ActionButton>
  </div>
)
