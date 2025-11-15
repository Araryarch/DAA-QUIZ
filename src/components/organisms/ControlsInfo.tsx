export const ControlsInfo = () => (
  <div>
    <h3 className="text-sm font-medium text-zinc-900 mb-3">Controls</h3>
    <div className="space-y-2 text-sm text-zinc-600">
      <div className="flex items-center gap-2">
        <kbd className="px-2 py-1 bg-white border border-zinc-300 rounded text-xs font-mono text-zinc-700">
          ↑ ↓ ← →
        </kbd>
        <span>Arrow keys</span>
      </div>
      <div className="flex items-center gap-2">
        <kbd className="px-2 py-1 bg-white border border-zinc-300 rounded text-xs font-mono text-zinc-700">
          W A S D
        </kbd>
        <span>Alternative keys</span>
      </div>
    </div>
  </div>
)
