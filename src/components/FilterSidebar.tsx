'use client'

import { AvailableFilters } from '@/types'

interface Props {
  availableFilters: AvailableFilters
  activeFilters: Record<string, string>
  onFilterChange: (key: string, value: string) => void
  totalMatches: number
}

export default function FilterSidebar({ availableFilters, activeFilters, onFilterChange, totalMatches }: Props) {
  const activeFeatures = (activeFilters.features || '').split(',').filter(Boolean)

  function toggleFeature(feature: string) {
    const exists = activeFeatures.includes(feature)
    const updated = exists
      ? activeFeatures.filter((f) => f !== feature)
      : [...activeFeatures, feature]
    onFilterChange('features', updated.join(','))
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-1">Filters</h3>
        <p className="text-xs text-zinc-600">{totalMatches} cars match</p>
      </div>

      <div>
        <h4 className="text-sm font-medium text-zinc-300 mb-2">Body Type</h4>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
            <input
              type="radio"
              name="bodyType"
              checked={!activeFilters.bodyType}
              onChange={() => onFilterChange('bodyType', '')}
              className="accent-emerald-500"
            />
            All
          </label>
          {availableFilters.bodyTypes.map((bt) => (
            <label key={bt} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
              <input
                type="radio"
                name="bodyType"
                checked={activeFilters.bodyType === bt}
                onChange={() => onFilterChange('bodyType', bt)}
                className="accent-emerald-500"
              />
              {bt}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-zinc-300 mb-2">Fuel Type</h4>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
            <input
              type="radio"
              name="fuelType"
              checked={!activeFilters.fuelType}
              onChange={() => onFilterChange('fuelType', '')}
              className="accent-emerald-500"
            />
            All
          </label>
          {availableFilters.fuelTypes.map((ft) => (
            <label key={ft} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
              <input
                type="radio"
                name="fuelType"
                checked={activeFilters.fuelType === ft}
                onChange={() => onFilterChange('fuelType', ft)}
                className="accent-emerald-500"
              />
              {ft}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-zinc-300 mb-2">Transmission</h4>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
            <input
              type="radio"
              name="transmission"
              checked={!activeFilters.transmission}
              onChange={() => onFilterChange('transmission', '')}
              className="accent-emerald-500"
            />
            All
          </label>
          {availableFilters.transmissions.map((t) => (
            <label key={t} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
              <input
                type="radio"
                name="transmission"
                checked={activeFilters.transmission === t}
                onChange={() => onFilterChange('transmission', t)}
                className="accent-emerald-500"
              />
              {t}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-zinc-300 mb-2">Max Budget</h4>
        <div className="space-y-1.5">
          {[
            { label: 'Any', value: '' },
            { label: 'Under ₹10L', value: '10' },
            { label: 'Under ₹15L', value: '15' },
            { label: 'Under ₹20L', value: '20' },
            { label: 'Under ₹30L', value: '30' },
            { label: 'Under ₹50L', value: '50' },
          ].map(({ label, value }) => (
            <label key={value || 'any'} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
              <input
                type="radio"
                name="budgetMax"
                checked={(activeFilters.budgetMax || '') === value}
                onChange={() => onFilterChange('budgetMax', value)}
                className="accent-emerald-500"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-zinc-300 mb-2">Seating</h4>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
            <input
              type="radio"
              name="seatingMin"
              checked={!activeFilters.seatingMin}
              onChange={() => onFilterChange('seatingMin', '')}
              className="accent-emerald-500"
            />
            Any
          </label>
          {availableFilters.seatingOptions.map((s) => (
            <label key={s} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
              <input
                type="radio"
                name="seatingMin"
                checked={activeFilters.seatingMin === String(s)}
                onChange={() => onFilterChange('seatingMin', String(s))}
                className="accent-emerald-500"
              />
              {s} Seats
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-zinc-300 mb-2">Safety Rating</h4>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
            <input
              type="radio"
              name="safetyMin"
              checked={!activeFilters.safetyMin}
              onChange={() => onFilterChange('safetyMin', '')}
              className="accent-emerald-500"
            />
            Any
          </label>
          {availableFilters.safetyOptions.map((s) => (
            <label key={s} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
              <input
                type="radio"
                name="safetyMin"
                checked={activeFilters.safetyMin === String(s)}
                onChange={() => onFilterChange('safetyMin', String(s))}
                className="accent-emerald-500"
              />
              {s}★ &amp; above
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-zinc-300 mb-2">Features</h4>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {availableFilters.featureOptions.map((f) => (
            <label key={f} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
              <input
                type="checkbox"
                checked={activeFeatures.includes(f)}
                onChange={() => toggleFeature(f)}
                className="accent-emerald-500 rounded"
              />
              {f}
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          const params = new URLSearchParams(window.location.search)
          const q = params.get('q')
          if (q) {
            window.location.href = `/results?q=${encodeURIComponent(q)}`
          }
        }}
        className="w-full px-4 py-2 text-sm bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg transition-all"
      >
        Reset Filters
      </button>
    </div>
  )
}
