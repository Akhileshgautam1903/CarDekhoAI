'use client'

import { ScoredCar } from '@/types'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import BookmarkButton from '@/components/BookmarkButton'

interface Props {
  car: ScoredCar
}

const bodyTypeColors: Record<string, string> = {
  SUV: 'bg-amber-600/20 text-amber-400 border-amber-600/30',
  Sedan: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
  Hatchback: 'bg-green-600/20 text-green-400 border-green-600/30',
  MUV: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
  Coupe: 'bg-pink-600/20 text-pink-400 border-pink-600/30',
  Convertible: 'bg-rose-600/20 text-rose-400 border-rose-600/30',
}

export default function CarCard({ car }: Props) {
  const router = useRouter()
  const [selected, setSelected] = useState(false)
  const scoreColor = car.matchScore >= 85 ? 'text-emerald-400' : car.matchScore >= 70 ? 'text-amber-400' : 'text-zinc-400'

  function getFuelBadgeColor(fuel: string) {
    switch (fuel) {
      case 'EV': return 'bg-emerald-600/20 text-emerald-400'
      case 'Hybrid': return 'bg-cyan-600/20 text-cyan-400'
      case 'CNG': return 'bg-orange-600/20 text-orange-400'
      case 'Diesel': return 'bg-zinc-600/20 text-zinc-300'
      default: return 'bg-blue-600/20 text-blue-300'
    }
  }

  return (
    <div className="relative group">
      <div
        className={`bg-zinc-800/60 border rounded-xl overflow-hidden transition-all hover:border-zinc-600 hover:bg-zinc-800/80 ${selected ? 'border-emerald-500' : 'border-zinc-700/50'}`}
      >
        <Link href={`/cars/${car.id}`}>
          <div className="h-44 bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.08),transparent_70%)]" />
            <div className="text-center z-10">
              <div className="text-5xl font-bold text-zinc-600 select-none">
                {car.make.split(' ')[0][0]}{car.model[0]}
              </div>
              <div className="text-xs text-zinc-500 mt-1">{car.make} {car.model}</div>
            </div>
            <div className="absolute top-3 left-3">
              <BookmarkButton carId={car.id} />
            </div>
            <div className="absolute top-3 right-3">
              <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${scoreColor} bg-zinc-900/80 border border-zinc-700/50`}>
                {car.matchScore}%
              </span>
            </div>
          </div>
        </Link>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-white font-semibold text-lg leading-tight">
                {car.make} {car.model}
              </h3>
              <p className="text-zinc-400 text-sm">{car.variant}</p>
            </div>
            <div className="text-right">
              <p className="text-white font-bold text-lg">₹{car.price}L</p>
            </div>
          </div>

          <p className="text-zinc-500 text-xs mb-3 line-clamp-1">{car.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            <span className={`px-2 py-0.5 text-xs rounded-md border ${bodyTypeColors[car.bodyType] || 'bg-zinc-600/20 text-zinc-400 border-zinc-600/30'}`}>
              {car.bodyType}
            </span>
            <span className={`px-2 py-0.5 text-xs rounded-md border ${getFuelBadgeColor(car.fuelType)}`}>
              {car.fuelType}
            </span>
            <span className="px-2 py-0.5 text-xs rounded-md border bg-zinc-600/20 text-zinc-300 border-zinc-600/30">
              {car.transmission}
            </span>
            <span className="px-2 py-0.5 text-xs rounded-md border bg-zinc-600/20 text-zinc-300 border-zinc-600/30">
              {car.safetyRating}★ Safety
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-500 mb-3">
            <span>{car.mileage} {car.fuelType === 'EV' ? 'km/charge' : 'kmpl'}</span>
            <span>{car.seatingCapacity} seats</span>
            <span>{car.engineCC > 0 ? `${car.engineCC}cc` : `${car.horsepower}hp`}</span>
          </div>

          {car.reasoning && (
            <p className="text-emerald-400/80 text-xs italic mb-3 leading-relaxed border-t border-zinc-700/30 pt-3">
              {car.reasoning}
            </p>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => router.push(`/cars/${car.id}`)}
              className="flex-1 px-3 py-2 text-xs font-medium bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg transition-all"
            >
              View Details
            </button>
            <button
              onClick={() => {
                const existing = JSON.parse(sessionStorage.getItem('compareIds') || '[]')
                const ids: number[] = existing
                if (selected) {
                  setSelected(false)
                  sessionStorage.setItem('compareIds', JSON.stringify(ids.filter((id: number) => id !== car.id)))
                } else {
                  if (ids.length >= 4) {
                    alert('You can compare up to 4 cars')
                    return
                  }
                  setSelected(true)
                  sessionStorage.setItem('compareIds', JSON.stringify([...ids, car.id]))
                }
              }}
              className={`px-3 py-2 text-xs font-medium rounded-lg transition-all ${selected ? 'bg-emerald-600 text-white' : 'bg-zinc-700 hover:bg-zinc-600 text-zinc-300'}`}
            >
              {selected ? 'Selected' : 'Compare'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
