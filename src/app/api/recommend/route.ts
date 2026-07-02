import { NextRequest } from 'next/server'
import { ExtractedFilters } from '@/types'
import { getAllCars, extractFiltersFromQuery } from '@/lib/car-db'
import { extractFiltersFromNLP } from '@/lib/nlp-extractor'
import { rankCars } from '@/lib/ranking-engine'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    let filters: ExtractedFilters

    if (body.query && typeof body.query === 'string') {
      let llmFilters: ExtractedFilters
      try {
        llmFilters = await extractFiltersFromNLP(body.query)
      } catch {
        llmFilters = extractFiltersFromQuery(body.query) as ExtractedFilters
      }
      if (body.overrideFilters) {
        filters = { ...llmFilters, ...body.overrideFilters }
      } else {
        filters = llmFilters
      }
    } else if (body.filters) {
      filters = body.filters as ExtractedFilters
    } else {
      return Response.json(
        { error: 'Provide either "query" (string) or "filters" (object)' },
        { status: 400 }
      )
    }

    const candidates = getAllCars(filters)

    if (candidates.length === 0) {
      return Response.json({
        cars: [],
        filters,
        totalMatches: 0,
      })
    }

    const topCandidates = candidates.slice(0, 10)

    const context = body.query
      ? { query: body.query, filters }
      : { filters }

    let scored = await rankCars(topCandidates, context)

    if (scored.length === 0) {
      scored = topCandidates.slice(0, 4).map((c) => ({
        ...c,
        matchScore: 50,
        reasoning: 'Matches your filters.',
      }))
    }

    return Response.json({
      cars: scored,
      filters,
      totalMatches: candidates.length,
    })
  } catch (error) {
    console.error('Recommend API error:', error)
    return Response.json(
      { error: 'Failed to process recommendation' },
      { status: 500 }
    )
  }
}
