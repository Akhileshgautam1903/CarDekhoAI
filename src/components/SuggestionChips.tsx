'use client'

import { useRouter } from 'next/navigation'
import { ExtractedFilters } from '@/types'

const suggestions: { label: string; filters: ExtractedFilters }[] = [
  {
    label: 'Safe family SUV under 20 lakhs',
    filters: { budgetMax: 20, bodyType: 'SUV', safetyMin: 4, usage: 'family' },
  },
  {
    label: 'Best mileage hatchback for city',
    filters: { bodyType: 'Hatchback', usage: 'city', budgetMax: 10 },
  },
  {
    label: 'Automatic car under 10 lakhs',
    filters: { budgetMax: 10, transmission: 'Automatic' },
  },
  {
    label: '7-seater SUV for long drives',
    filters: { bodyType: 'SUV', seatingMin: 7, usage: 'family' },
  },
  {
    label: 'Electric car with good range',
    filters: { fuelType: 'EV' },
  },
]

export default function SuggestionChips() {
  const router = useRouter()

  return (
    <div className="flex flex-wrap gap-3 justify-center max-w-2xl mx-auto mt-6">
      {suggestions.map((s) => (
        <button
          key={s.label}
          onClick={() =>
            router.push(
              `/results?q=${encodeURIComponent(s.label)}&filters=${encodeURIComponent(JSON.stringify(s.filters))}`
            )
          }
          className="px-4 py-2 text-sm bg-zinc-800/60 hover:bg-zinc-700 border border-zinc-700/50 rounded-full text-zinc-300 hover:text-white transition-all"
        >
          {s.label}
        </button>
      ))}
    </div>
  )
}
