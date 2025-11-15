interface CellProps {
  cellSize: string
  cellType: 'wall' | 'player' | 'objective' | 'path' | 'visited' | 'empty'
  emoji?: string
  rotation?: string
}

export const MazeCell = ({
  cellSize,
  cellType,
  emoji,
  rotation,
}: CellProps) => {
  const bgColorMap: Record<string, string> = {
    wall: 'bg-zinc-800',
    player: 'bg-zinc-50',
    objective: 'bg-zinc-200',
    path: 'bg-zinc-400',
    visited: 'bg-blue-300',
    empty: 'bg-zinc-50',
  }

  const renderCellContent = () => {
    if (cellType === 'player' && emoji) {
      return (
        <span
          className={`transform transition-transform duration-150 ${rotation}`}
          aria-label="Player position"
        >
          {emoji}
        </span>
      )
    }
    if (cellType === 'objective') {
      return <span aria-label="Objective">⭐</span>
    }
    if (cellType === 'path') {
      return <span className="text-zinc-50 text-xs">·</span>
    }
    if (cellType === 'visited') {
      return <span className="text-zinc-50 text-xs">◦</span>
    }
    return null
  }

  return (
    <div
      className={`${cellSize} flex items-center justify-center text-base sm:text-lg ${bgColorMap[cellType]}`}
      role="img"
      aria-label={cellType}
    >
      {renderCellContent()}
    </div>
  )
}
