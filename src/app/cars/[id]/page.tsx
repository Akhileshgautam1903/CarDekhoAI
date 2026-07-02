'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Car, Review } from '@/types'
import Link from 'next/link'

export default function CarDetailPage() {
  const params = useParams()
  const id = params.id as string

  const [car, setCar] = useState<Car | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    fetch(`/api/cars/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          setError(data.error)
        } else {
          setCar(data.car)
          setReviews(data.reviews || [])
        }
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to load car details')
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-8 animate-pulse space-y-6">
        <div className="h-4 w-24 bg-zinc-800/60 rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-4">
            <div className="h-64 bg-zinc-800/60 rounded-xl" />
            <div className="h-8 w-64 bg-zinc-800/60 rounded" />
            <div className="h-4 w-48 bg-zinc-800/40 rounded" />
            <div className="h-6 w-32 bg-zinc-800/60 rounded" />
            <div className="h-4 w-full bg-zinc-800/40 rounded" />
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((i) => <div key={i} className="h-6 w-20 bg-zinc-800/50 rounded-full" />)}
            </div>
          </div>
          <div className="lg:col-span-2 space-y-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
              <div key={i} className="h-10 bg-zinc-800/40 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error || !car) {
    return (
      <div className="text-center py-32 text-zinc-500">
        <p className="text-lg mb-2">{error || 'Car not found'}</p>
        <Link href="/results" className="text-emerald-500 hover:underline text-sm">Back to results</Link>
      </div>
    )
  }

  const specs = [
    { label: 'Price', value: `₹${car.price}L` },
    { label: 'Body Type', value: car.bodyType },
    { label: 'Fuel Type', value: car.fuelType },
    { label: 'Transmission', value: car.transmission },
    { label: 'Mileage', value: `${car.mileage} ${car.fuelType === 'EV' ? 'km/charge' : 'kmpl'}` },
    { label: 'Engine', value: car.engineCC > 0 ? `${car.engineCC}cc` : '-' },
    { label: 'Horsepower', value: `${car.horsepower}hp` },
    { label: 'Torque', value: `${car.torque}Nm` },
    { label: 'Seating', value: `${car.seatingCapacity}` },
    { label: 'Boot Space', value: `${car.bootSpace}L` },
    { label: 'Safety Rating', value: `${car.safetyRating}★ NCAP` },
  ]

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <Link href="/results" className="text-sm text-zinc-500 hover:text-white transition-colors mb-6 inline-block">
        &larr; Back to results
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <div className="h-64 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.08),transparent_70%)]" />
            <div className="text-center z-10">
              <div className="text-8xl font-bold text-zinc-600 select-none">
                {car.make.split(' ')[0][0]}{car.model[0]}
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-white mb-1">
            {car.make} {car.model}
          </h1>
          <p className="text-zinc-400 text-lg mb-1">{car.variant}</p>
          <p className="text-emerald-400 text-2xl font-bold mb-4">₹{car.price} Lakhs</p>
          <p className="text-zinc-500 text-sm mb-6">{car.description}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {car.features.map((f) => (
              <span key={f} className="px-3 py-1 text-xs bg-zinc-800/80 border border-zinc-700/50 rounded-full text-zinc-300">
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-white mb-4">Specifications</h2>
          <div className="space-y-0.5">
            {specs.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between py-2.5 px-4 bg-zinc-800/40 rounded-lg">
                <span className="text-sm text-zinc-400">{label}</span>
                <span className="text-sm text-white font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-lg font-semibold text-white mb-4">User Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-zinc-500 text-sm">No reviews yet</p>
        ) : (
          <div className="space-y-3">
            {reviews.map((review) => (
              <div key={review.id} className="bg-zinc-800/40 border border-zinc-800 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium text-sm">{review.author}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400 text-sm font-medium">{review.rating}/5</span>
                    <span className="text-zinc-600 text-xs">{review.date}</span>
                  </div>
                </div>
                <p className="text-zinc-400 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
