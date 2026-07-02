import { NextRequest } from 'next/server'
import { getCarsByIds } from '@/lib/car-db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const ids: number[] = body.ids

    if (!Array.isArray(ids) || ids.length === 0 || ids.length > 20) {
      return Response.json(
        { error: 'Invalid car IDs' },
        { status: 400 }
      )
    }

    const cars = getCarsByIds(ids)

    return Response.json({ cars })
  } catch {
    return Response.json(
      { error: 'Failed to process comparison' },
      { status: 500 }
    )
  }
}
