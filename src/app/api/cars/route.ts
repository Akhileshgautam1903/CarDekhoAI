import { NextRequest } from 'next/server'
import { getAllCars, getAvailableFilters } from '@/lib/car-db'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl

  const filters = {
    budgetMin: searchParams.get('budget_min')
      ? parseFloat(searchParams.get('budget_min')!)
      : undefined,
    budgetMax: searchParams.get('budget_max')
      ? parseFloat(searchParams.get('budget_max')!)
      : undefined,
    bodyType: searchParams.get('body_type') ?? undefined,
    fuelType: searchParams.get('fuel_type') ?? undefined,
    transmission: searchParams.get('transmission') ?? undefined,
    seatingMin: searchParams.get('seating_min')
      ? parseInt(searchParams.get('seating_min')!)
      : undefined,
    safetyMin: searchParams.get('safety_min')
      ? parseInt(searchParams.get('safety_min')!)
      : undefined,
  } as any

  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')

  let cars = getAllCars(filters)
  const total = cars.length

  const start = (page - 1) * limit
  const paginatedCars = cars.slice(start, start + limit)

  const availableFilters = getAvailableFilters()

  return Response.json({
    cars: paginatedCars,
    total,
    page,
    limit,
    availableFilters,
  })
}
