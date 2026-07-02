export interface Car {
  id: number
  make: string
  model: string
  variant: string
  price: number
  fuelType: FuelType
  transmission: Transmission
  mileage: number
  engineCC: number
  horsepower: number
  torque: number
  bodyType: BodyType
  seatingCapacity: number
  bootSpace: number
  safetyRating: number
  features: string[]
  imageUrl: string
  description: string
}

export interface Review {
  id: number
  carId: number
  author: string
  rating: number
  comment: string
  date: string
}

export interface ScoredCar extends Car {
  matchScore: number
  reasoning: string
}

export interface ExtractedFilters {
  budgetMin?: number
  budgetMax?: number
  bodyType?: BodyType
  fuelType?: FuelType
  transmission?: Transmission
  seatingMin?: number
  safetyMin?: number
  usage?: UsageType
  features?: string[]
}

export interface AvailableFilters {
  bodyTypes: BodyType[]
  fuelTypes: FuelType[]
  transmissions: Transmission[]
  priceRange: [number, number]
  seatingOptions: number[]
  safetyOptions: number[]
  featureOptions: string[]
}

export interface RecommendResponse {
  cars: ScoredCar[]
  filters: ExtractedFilters
  totalMatches: number
}

export interface CompareResponse {
  cars: Car[]
}

export type FuelType = 'Petrol' | 'Diesel' | 'EV' | 'Hybrid' | 'CNG'
export type Transmission = 'Manual' | 'Automatic' | 'CVT' | 'DCT'
export type BodyType = 'Hatchback' | 'Sedan' | 'SUV' | 'MUV' | 'Coupe' | 'Convertible'
export type UsageType = 'daily_commute' | 'family' | 'offroad' | 'performance' | 'city'
