import { NextRequest } from 'next/server'
import { getCarById, getReviewsByCarId } from '@/lib/car-db'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const carId = parseInt(id)

  if (isNaN(carId)) {
    return Response.json({ error: 'Invalid car ID' }, { status: 400 })
  }

  const car = getCarById(carId)

  if (!car) {
    return Response.json({ error: 'Car not found' }, { status: 404 })
  }

  const reviews = getReviewsByCarId(carId)

  return Response.json({ car, reviews })
}
