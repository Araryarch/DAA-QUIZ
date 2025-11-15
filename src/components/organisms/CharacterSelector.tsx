import { Character } from '@/stores/mazeStore'

interface CharacterSelectorProps {
  characters: Character[]
  selectedCharacterId: string
  onSelectCharacter: (character: Character) => void
}

export const CharacterSelector = ({
  characters,
  selectedCharacterId,
  onSelectCharacter,
}: CharacterSelectorProps) => (
  <div>
    <h3 className="text-sm font-medium text-zinc-900 mb-3">Character</h3>
    <div className="grid grid-cols-3 gap-2">
      {characters.map((char) => (
        <button
          key={char.id}
          onClick={() => onSelectCharacter(char)}
          className={`p-3 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-zinc-900 ${
            selectedCharacterId === char.id
              ? 'border-zinc-900 bg-white shadow-sm'
              : 'border-zinc-200 bg-white hover:border-zinc-300'
          }`}
          aria-pressed={selectedCharacterId === char.id}
          aria-label={`Select ${char.name}`}
        >
          <div className="text-2xl mb-1" role="img" aria-label={char.emoji}>
            {char.emoji}
          </div>
          <div className="text-xs text-zinc-600">{char.name}</div>
        </button>
      ))}
    </div>
  </div>
)
