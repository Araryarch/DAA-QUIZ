import { StatItem } from '@/components/atoms'

interface GameHeaderProps {
  title: string
  level: number
  score: number
  moves: number
  gridSize: number
}

export const GameHeader = ({
  title,
  level,
  score,
  moves,
  gridSize,
}: GameHeaderProps) => (
  <div className="mb-6">
    <h1 className="text-3xl sm:text-4xl font-light text-zinc-900 tracking-tight mb-2">
      {title}
    </h1>
    <div className="h-px bg-zinc-200" />

    <div className="flex items-center justify-between mt-4 text-sm flex-wrap gap-2">
      <div className="flex items-center gap-4">
        <StatItem label="Level" value={level} />
        <div className="w-px h-4 bg-zinc-300" />
        <StatItem label="Score" value={score} />
        <div className="w-px h-4 bg-zinc-300" />
        <StatItem label="Moves" value={moves} />
      </div>
      <div className="text-xs text-zinc-500" role="status" aria-live="polite">
        Classic Maze • {gridSize}×{gridSize}
      </div>
    </div>
  </div>
)
