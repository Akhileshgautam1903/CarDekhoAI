'use client'

import { useEffect, useState } from 'react'
import { Car } from '@/types'
import { getSavedCarIds, toggleSaveCar } from '@/lib/saved-cars'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import CarCardSkeleton from '@/components/CarCardSkeleton'

export default function SavedPage() {
  const router = useRouter()
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedIds, setSelectedIds] = useState<number[]>([])

  useEffect(() => {
    const ids = getSavedCarIds()
    if (ids.length === 0) {
      setLoading(false)
      return
    }

    fetch('/api/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids }),
    })
      .then((r) => r.json())
      .then((data) => {
        setCars(data.cars || [])
        setLoading(false)
      })
      .catch(() => {
        console.error('Failed to load saved cars')
        setLoading(false)
      })
  }, [])

  function toggleCompare(id: number) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  function compareSelected() {
    if (selectedIds.length < 2) return
    sessionStorage.setItem('compareIds', JSON.stringify(selectedIds))
    router.push('/compare')
  }

  function compareAll() {
    const ids = cars.map((c) => c.id)
    sessionStorage.setItem('compareIds', JSON.stringify(ids))
    router.push('/compare')
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Saved Cars</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {cars.length} car{cars.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        {cars.length >= 2 && (
          <button
            onClick={compareAll}
            className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white text-sm font-medium rounded-lg transition-all"
          >
            Compare All ({cars.length})
          </button>
        )}
      </div>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => <CarCardSkeleton key={i} />)}
        </div>
      )}

      {!loading && cars.length === 0 && (
        <div className="text-center py-32 text-zinc-500">
          <svg className="w-12 h-12 mx-auto mb-4 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </svg>
          <p className="text-lg mb-2">No saved cars yet</p>
          <p className="text-sm text-zinc-600 mb-6">Bookmark cars from search results to save them here</p>
          <Link
            href="/results"
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-all"
          >
            Browse Cars
          </Link>
        </div>
      )}

      {!loading && cars.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <div
                key={car.id}
                className={`bg-zinc-800/60 border rounded-xl overflow-hidden transition-all group ${
                  selectedIds.includes(car.id)
                    ? 'border-emerald-500'
                    : 'border-zinc-700/50 hover:border-zinc-600'
                }`}
              >
                <Link href={`/cars/${car.id}`}>
                  <div className="h-36 bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-zinc-600 select-none">
                        {car.make.split(' ')[0][0]}{car.model[0]}
                      </div>
                    </div>
                  </div>
                </Link>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <Link href={`/cars/${car.id}`} className="hover:text-emerald-400 transition-colors">
                        <h3 className="text-white font-semibold">{car.make} {car.model}</h3>
                      </Link>
                      <p className="text-zinc-500 text-xs">{car.variant}</p>
                    </div>
                    <p className="text-white font-bold">₹{car.price}L</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="px-2 py-0.5 text-xs rounded-md border bg-zinc-700/30 text-zinc-300 border-zinc-600/30">{car.bodyType}</span>
                    <span className="px-2 py-0.5 text-xs rounded-md border bg-zinc-700/30 text-zinc-300 border-zinc-600/30">{car.fuelType}</span>
                    <span className="px-2 py-0.5 text-xs rounded-md border bg-zinc-700/30 text-zinc-300 border-zinc-600/30">{car.transmission}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 mt-3 pt-2 border-t border-zinc-800/40">
                    <span>{car.safetyRating}★ Safety</span>
                    <span>{car.mileage} {car.fuelType === 'EV' ? 'km/charge' : 'kmpl'}</span>
                    <span>{car.seatingCapacity} seats</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Link
                      href={`/cars/${car.id}`}
                      className="flex-1 px-3 py-2 text-xs font-medium bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg text-center transition-all"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => toggleCompare(car.id)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                        selectedIds.includes(car.id)
                          ? 'bg-emerald-600 text-white'
                          : 'bg-zinc-700 hover:bg-zinc-600 text-zinc-300'
                      }`}
                    >
                      {selectedIds.includes(car.id) ? 'Selected' : 'Compare'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedIds.length >= 2 && (
            <div className="sticky bottom-4 mt-8 mx-auto max-w-md">
              <div className="bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-3 flex items-center justify-between shadow-2xl">
                <span className="text-sm text-zinc-300">
                  {selectedIds.length} car{selectedIds.length > 1 ? 's' : ''} selected
                </span>
                <button
                  onClick={compareSelected}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition-all"
                >
                  Compare
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
