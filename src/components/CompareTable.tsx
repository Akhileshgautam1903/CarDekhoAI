'use client'

import { Car } from '@/types'
import { useEffect, useState } from 'react'

export default function CompareTable() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)

  function loadCars() {
    const ids = JSON.parse(sessionStorage.getItem('compareIds') || '[]')
    if (ids.length < 2) {
      setCars([])
      setLoading(false)
      return
    }

    setLoading(true)
    fetch('/api/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids }),
    })
      .then((r) => r.json())
      .then((data) => {
        setCars(data.cars)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  useEffect(() => {
    loadCars()
  }, [])

  function removeCar(id: number) {
    const ids = JSON.parse(sessionStorage.getItem('compareIds') || '[]')
    const updated = ids.filter((i: number) => i !== id)
    sessionStorage.setItem('compareIds', JSON.stringify(updated))
    setCars((prev) => {
      const remaining = prev.filter((c) => c.id !== id)
      return remaining
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="animate-spin h-8 w-8 border-2 border-emerald-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (cars.length < 2) {
    return (
      <div className="text-center py-32 text-zinc-500">
        <p className="text-lg mb-2">
          {cars.length === 0 ? 'No cars to compare' : 'Need at least 2 cars to compare'}
        </p>
        <a href="/results" className="text-emerald-500 hover:underline text-sm">
          Go to search results
        </a>
      </div>
    )
  }

  const rows: { label: string; getValue: (c: Car) => string | number }[] = [
    { label: 'Price', getValue: (c) => `₹${c.price}L` },
    { label: 'Body Type', getValue: (c) => c.bodyType },
    { label: 'Fuel Type', getValue: (c) => c.fuelType },
    { label: 'Transmission', getValue: (c) => c.transmission },
    { label: 'Mileage', getValue: (c) => `${c.mileage} ${c.fuelType === 'EV' ? 'km/charge' : 'kmpl'}` },
    { label: 'Engine', getValue: (c) => c.engineCC > 0 ? `${c.engineCC}cc` : '-' },
    { label: 'Power', getValue: (c) => `${c.horsepower}hp` },
    { label: 'Torque', getValue: (c) => `${c.torque}Nm` },
    { label: 'Seating', getValue: (c) => `${c.seatingCapacity}` },
    { label: 'Boot Space', getValue: (c) => `${c.bootSpace}L` },
    { label: 'Safety', getValue: (c) => `${c.safetyRating}★ NCAP` },
    { label: 'Features', getValue: (c) => c.features.slice(0, 5).join(', ') },
  ]

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left text-zinc-500 font-medium py-3 px-4 w-36"></th>
            {cars.map((c) => (
              <th key={c.id} className="text-left font-semibold text-white py-3 px-4 min-w-[180px]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <a href={`/cars/${c.id}`} className="hover:text-emerald-400 transition-colors">
                      {c.make} {c.model}
                    </a>
                    <div className="text-xs text-zinc-500 font-normal mt-0.5">{c.variant}</div>
                  </div>
                  <button
                    onClick={() => removeCar(c.id)}
                    className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full text-zinc-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
                    title="Remove from comparison"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-zinc-800">
              <td className="text-zinc-400 font-medium py-3 px-4 whitespace-nowrap">{row.label}</td>
              {cars.map((c) => (
                <td key={c.id} className="text-zinc-300 py-3 px-4">
                  {row.getValue(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
