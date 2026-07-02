'use client'

import { Suspense } from 'react'
import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { ScoredCar, ExtractedFilters, AvailableFilters } from '@/types'
import CarCard from '@/components/CarCard'
import CarCardSkeleton from '@/components/CarCardSkeleton'
import FilterSidebar from '@/components/FilterSidebar'

function ResultsContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const presetRaw = searchParams.get('filters')
  const presetFilters: ExtractedFilters | null = presetRaw
    ? JSON.parse(decodeURIComponent(presetRaw))
    : null

  const [cars, setCars] = useState<ScoredCar[]>([])
  const [filters, setFilters] = useState<ExtractedFilters>({})
  const [availableFilters, setAvailableFilters] = useState<AvailableFilters>({
    bodyTypes: [], fuelTypes: [], transmissions: [], priceRange: [0, 0],
    seatingOptions: [], safetyOptions: [], featureOptions: [],
  })
  const [totalMatches, setTotalMatches] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({})

  const fetchRecommendations = useCallback(async (overrideFilters?: Record<string, string>) => {
    setLoading(true)
    setError('')

    try {
      const body: any = {}

      if (overrideFilters) {
        const merged: Record<string, any> = { ...filters }
        Object.entries(overrideFilters).forEach(([key, value]) => {
          if (!value) {
            delete merged[key]
          } else if (key === 'features') {
            merged.features = value.split(',').filter(Boolean)
          } else if (['budgetMax', 'budgetMin', 'seatingMin', 'safetyMin'].includes(key)) {
            merged[key] = Number(value)
          } else {
            merged[key] = value
          }
        })
        body.filters = merged
      } else if (presetFilters) {
        body.filters = presetFilters
      } else if (query) {
        body.query = query
      } else {
        body.filters = {}
      }

      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to fetch recommendations')
      }

      const data = await res.json()
      setCars(data.cars || [])
      setFilters(data.filters || {})
      setTotalMatches(data.totalMatches || 0)

      if (!overrideFilters && data.filters) {
        const mapped: Record<string, string> = {}
        const f = data.filters
        if (f.bodyType) mapped.bodyType = f.bodyType
        if (f.fuelType) mapped.fuelType = f.fuelType
        if (f.transmission) mapped.transmission = f.transmission
        if (f.budgetMax) mapped.budgetMax = String(f.budgetMax)
        if (f.safetyMin) mapped.safetyMin = String(f.safetyMin)
        if (f.seatingMin) mapped.seatingMin = String(f.seatingMin)
        if (f.features && f.features.length > 0) mapped.features = f.features.join(',')
        setActiveFilters(mapped)
      }

      const availRes = await fetch('/api/cars?limit=1')
      if (availRes.ok) {
        const availData = await availRes.json()
        setAvailableFilters(availData.availableFilters || {
          bodyTypes: [], fuelTypes: [], transmissions: [], priceRange: [0, 0],
          seatingOptions: [], safetyOptions: [], featureOptions: [],
        })
      }

    } catch (err: any) {
      setError(err.message || 'Something went wrong')
      setCars([])
    } finally {
      setLoading(false)
    }
  }, [query, filters, presetFilters])

  useEffect(() => {
    if (query) {
      sessionStorage.setItem('lastSearchUrl', window.location.href)
      fetchRecommendations()
    } else {
      setLoading(false)
    }
  }, [query])

  const handleFilterChange = (key: string, value: string) => {
    const updated = { ...activeFilters, [key]: value }
    setActiveFilters(updated)
    fetchRecommendations(updated)
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        {query && (
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-white">Results</h1>
            <span className="text-zinc-500">for</span>
            <span className="text-emerald-400 font-medium italic">&ldquo;{query}&rdquo;</span>
          </div>
        )}
        {!query && (
          <h1 className="text-2xl font-bold text-white mb-2">Browse Cars</h1>
        )}
      </div>

      <div className="flex gap-8">
        <aside className="w-56 shrink-0">
          <FilterSidebar
            availableFilters={availableFilters}
            activeFilters={activeFilters}
            onFilterChange={handleFilterChange}
            totalMatches={totalMatches}
          />
        </aside>

        <div className="flex-1 min-w-0">
          {loading && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-zinc-500">AI is analyzing your preferences...</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
                    <CarCardSkeleton />
                  </div>
                ))}
              </div>
            </div>
          )}

          {error && !loading && (
            <div className="text-center py-16">
              <div className="text-red-400 text-lg mb-2">Oops!</div>
              <p className="text-zinc-400 text-sm mb-4">{error}</p>
              <button
                onClick={() => fetchRecommendations()}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm transition-all"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && cars.length === 0 && (
            <div className="text-center py-32 text-zinc-500">
              <p className="text-lg mb-2">No cars match your criteria</p>
              <p className="text-sm text-zinc-600">Try adjusting your filters or search for something different</p>
            </div>
          )}

          {!loading && !error && cars.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-6">Top 4 Picks for You</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cars.map((car, i) => (
                  <div key={car.id} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                    <CarCard car={car} />
                  </div>
                ))}
              </div>
              {totalMatches > cars.length && (
                <p className="text-center text-sm text-zinc-600 mt-8">
                  Need more options? Try adjusting the filters &rarr;
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="h-8 w-48 bg-zinc-800/60 rounded animate-pulse" />
        </div>
        <div className="flex gap-8">
          <aside className="w-56 shrink-0 space-y-4">
            <div className="h-4 w-20 bg-zinc-800/60 rounded animate-pulse" />
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => <div key={i} className="h-4 w-full bg-zinc-800/40 rounded animate-pulse" />)}
            </div>
          </aside>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => <CarCardSkeleton key={i} />)}
          </div>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
