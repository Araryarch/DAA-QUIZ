import { ActionButton } from '@/components/atoms'

interface LevelCompleteProps {
  moves: number
  onContinue: () => void
}

export const LevelComplete = ({ moves, onContinue }: LevelCompleteProps) => (
  <div
    className="mb-6 p-6 bg-zinc-50 rounded-lg border border-zinc-200"
    role="status"
    aria-live="assertive"
  >
    <h2 className="text-xl font-light text-zinc-900 mb-2">Level Complete</h2>
    <p className="text-sm text-zinc-600 mb-4">Finished in {moves} moves</p>
    <ActionButton variant="primary" onClick={onContinue}>
      Continue
    </ActionButton>
  </div>
)
