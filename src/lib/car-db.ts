import { Car, Review, ExtractedFilters, AvailableFilters } from '@/types'
import carsData from '@/data/cars.json'
import reviewsData from '@/data/reviews.json'

const cars: Car[] = carsData as Car[]
const reviews: Review[] = reviewsData as Review[]

export function getAllCars(filters?: Partial<ExtractedFilters>): Car[] {
  if (!filters) return cars

  return cars.filter((car) => {
    if (filters.budgetMin && car.price < filters.budgetMin) return false
    if (filters.budgetMax && car.price > filters.budgetMax) return false
    if (filters.bodyType && car.bodyType !== filters.bodyType) return false
    if (filters.fuelType && car.fuelType !== filters.fuelType) return false
    if (filters.transmission && car.transmission !== filters.transmission) return false
    if (filters.seatingMin && car.seatingCapacity < filters.seatingMin) return false
    if (filters.safetyMin && car.safetyRating < filters.safetyMin) return false
    if (filters.features && filters.features.length > 0) {
      const carFeatureNames = car.features.map((f) => f.toLowerCase())
      const hasAll = filters.features.every((f) =>
        carFeatureNames.some((cf) => cf.includes(f.toLowerCase()))
      )
      if (!hasAll) return false
    }
    return true
  })
}

export function getCarById(id: number): Car | undefined {
  return cars.find((c) => c.id === id)
}

export function getCarsByIds(ids: number[]): Car[] {
  return cars.filter((c) => ids.includes(c.id))
}

export function getReviewsByCarId(carId: number): Review[] {
  return reviews.filter((r) => r.carId === carId)
}

export function getAvailableFilters(candidates?: Car[]): AvailableFilters {
  const source = candidates ?? cars

  const bodyTypes = [...new Set(source.map((c) => c.bodyType))] as AvailableFilters['bodyTypes']
  const fuelTypes = [...new Set(source.map((c) => c.fuelType))] as AvailableFilters['fuelTypes']
  const transmissions = [...new Set(source.map((c) => c.transmission))] as AvailableFilters['transmissions']
  const prices = source.map((c) => c.price)
  const priceRange: [number, number] = [Math.min(...prices), Math.max(...prices)]

  const seatingOptions = [...new Set(source.map((c) => c.seatingCapacity))].sort()
  const safetyOptions = [...new Set(source.map((c) => c.safetyRating))].sort()

  const allFeatures = source.flatMap((c) => c.features)
  const featureCounts = new Map<string, number>()
  allFeatures.forEach((f) => featureCounts.set(f, (featureCounts.get(f) || 0) + 1))
  const featureOptions = [...featureCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([name]) => name)

  return { bodyTypes, fuelTypes, transmissions, priceRange, seatingOptions, safetyOptions, featureOptions }
}

export function getCars(): Car[] {
  return cars
}

export function extractFiltersFromQuery(query: string): Partial<ExtractedFilters> {
  const q = query.toLowerCase()
  const filters: Partial<ExtractedFilters> = {}

  const priceMatch = q.match(/(?:under|below|upto?|less than|within|max|budget of?)\s*(?:rs\.?\s*)?(\d+)(?:\s*l(?:akhs?)?)?/i)
  if (priceMatch) {
    filters.budgetMax = parseFloat(priceMatch[1])
  }
  const minPriceMatch = q.match(/(?:above|over|more than|starting from|min)\s*(?:rs\.?\s*)?(\d+)(?:\s*l(?:akhs?)?)?/i)
  if (minPriceMatch) {
    filters.budgetMin = parseFloat(minPriceMatch[1])
  }
  const rangeMatch = q.match(/(?:between|from)\s*(\d+)\s*(?:to|-|and)\s*(\d+)\s*l(?:akhs?)?/i)
  if (rangeMatch) {
    filters.budgetMin = parseFloat(rangeMatch[1])
    filters.budgetMax = parseFloat(rangeMatch[2])
  }

  const bodyTypes: Record<string, string> = {
    suv: 'SUV', 's.u.v': 'SUV', 'sports utility': 'SUV',
    sedan: 'Sedan', saloon: 'Sedan',
    hatchback: 'Hatchback', hatch: 'Hatchback',
    mpv: 'MUV', muv: 'MUV', 'multi purpose': 'MUV',
    coupe: 'Coupe', convertible: 'Convertible',
  }
  for (const [key, val] of Object.entries(bodyTypes)) {
    if (q.includes(key)) { filters.bodyType = val as any; break }
  }

  const fuelTypes: Record<string, string> = {
    petrol: 'Petrol', gasoline: 'Petrol',
    diesel: 'Diesel',
    ev: 'EV', electric: 'EV', 'electric car': 'EV',
    hybrid: 'Hybrid', 'self charging': 'Hybrid',
    cng: 'CNG',
  }
  for (const [key, val] of Object.entries(fuelTypes)) {
    if (q.includes(key)) { filters.fuelType = val as any; break }
  }

  if (q.includes('automatic') || q.includes('auto') || q.includes('at')) {
    filters.transmission = 'Automatic'
  } else if (q.includes('cvt')) {
    filters.transmission = 'CVT'
  } else if (q.includes('dct') || q.includes('dsg')) {
    filters.transmission = 'DCT'
  } else if (q.includes('manual') || q.includes('mt')) {
    filters.transmission = 'Manual'
  }

  if (q.includes('5 seat') || q.includes('five seat')) {
    filters.seatingMin = 5
  } else if (q.includes('7 seat') || q.includes('seven seat') || q.includes('7-seater') || q.includes('7 seater')) {
    filters.seatingMin = 7
  } else if (/(\d+)\s*seater/i.test(q)) {
    const match = q.match(/(\d+)\s*seater/i)
    if (match) filters.seatingMin = parseInt(match[1])
  }

  if (q.includes('safe') || q.includes('safety') || q.includes('5 star safety') || q.includes('ncap')) {
    filters.safetyMin = 4
  } else if (q.includes('3 star') || q.includes('4 star')) {
    filters.safetyMin = 3
  }

  if (q.includes('family')) {
    filters.usage = 'family'
  } else if (q.includes('commute') || q.includes('daily') || q.includes('office')) {
    filters.usage = 'daily_commute'
  } else if (q.includes('off road') || q.includes('offroad') || q.includes('off-roading')) {
    filters.usage = 'offroad'
  } else if (q.includes('performance') || q.includes('fast') || q.includes('sporty') || q.includes('powerful')) {
    filters.usage = 'performance'
  } else if (q.includes('city')) {
    filters.usage = 'city'
  }

  const featureKeywords = ['sunroof', 'sun roof', 'panoramic', 'adas', '360 camera', 'ventilated seats',
    'airbags', 'cruise control', 'wireless charging', 'touchscreen', 'automatic climate']
  const matched = featureKeywords.filter((f) => q.includes(f))
  if (matched.length > 0) {
    filters.features = matched
  }

  return filters
}
