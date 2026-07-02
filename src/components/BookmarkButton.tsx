'use client'

import { useState, useEffect } from 'react'
import { isCarSaved, toggleSaveCar } from '@/lib/saved-cars'

interface Props {
  carId: number
}

export default function BookmarkButton({ carId }: Props) {
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setSaved(isCarSaved(carId))
  }, [carId])

  function handleClick(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    const now = toggleSaveCar(carId)
    setSaved(now)
  }

  return (
    <button
      onClick={handleClick}
      className={`p-1.5 rounded-full transition-all hover:scale-110 ${
        saved ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
      }`}
      title={saved ? 'Remove from saved' : 'Save car'}
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
      </svg>
    </button>
  )
}
