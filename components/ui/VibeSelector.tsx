'use client'

interface Props {
  selected: string
  onSelect: (vibe: string) => void
}

const vibes = [
  { emoji: '💖', label: 'মনের কথা' },
  { emoji: '🌧', label: 'ক্ষমা' },
  { emoji: '🌙', label: 'না বলা কথা' },
  { emoji: '🌼', label: 'কৃতজ্ঞতা' },
  { emoji: '💔', label: 'হারিয়ে যাওয়া মানুষ' },
]

export default function VibeSelector({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {vibes.map((vibe) => {
        const active = selected === vibe.label

        return (
          <button
            key={vibe.label}
            type="button"
            onClick={() => onSelect(vibe.label)}
            className={`
              glass
              rounded-2xl
              p-4
              transition-all
              duration-300
              border

              ${
                active
                  ? 'border-pink-500 scale-105'
                  : 'border-white/10 hover:border-purple-500'
              }
            `}
          >
            <div className="text-2xl mb-2">
              {vibe.emoji}
            </div>

            <div className="text-sm text-gray-300">
              {vibe.label}
            </div>
          </button>
        )
      })}
    </div>
  )
}