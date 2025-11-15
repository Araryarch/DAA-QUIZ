interface MobileControlsProps {
  onMoveUp: () => void
  onMoveDown: () => void
  onMoveLeft: () => void
  onMoveRight: () => void
}

export const MobileControls = ({
  onMoveUp,
  onMoveDown,
  onMoveLeft,
  onMoveRight,
}: MobileControlsProps) => (
  <div className="lg:hidden mb-6 flex justify-center">
    <div
      className="inline-flex flex-col items-center gap-1"
      role="group"
      aria-label="Mobile controls"
    >
      <button
        onClick={onMoveUp}
        className="w-14 h-14 rounded-lg bg-white border border-zinc-300 font-light text-xl text-zinc-700 active:bg-zinc-100 hover:bg-zinc-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-colors"
        aria-label="Move up"
      >
        ↑
      </button>
      <div className="flex gap-1">
        <button
          onClick={onMoveLeft}
          className="w-14 h-14 rounded-lg bg-white border border-zinc-300 font-light text-xl text-zinc-700 active:bg-zinc-100 hover:bg-zinc-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-colors"
          aria-label="Move left"
        >
          ←
        </button>
        <button
          onClick={onMoveDown}
          className="w-14 h-14 rounded-lg bg-white border border-zinc-300 font-light text-xl text-zinc-700 active:bg-zinc-100 hover:bg-zinc-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-colors"
          aria-label="Move down"
        >
          ↓
        </button>
        <button
          onClick={onMoveRight}
          className="w-14 h-14 rounded-lg bg-white border border-zinc-300 font-light text-xl text-zinc-700 active:bg-zinc-100 hover:bg-zinc-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-colors"
          aria-label="Move right"
        >
          →
        </button>
      </div>
    </div>
  </div>
)
