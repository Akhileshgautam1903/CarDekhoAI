import { Car, ExtractedFilters, ScoredCar } from '@/types'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

function getApiKey(): string {
  const key = process.env.OPENROUTER_API_KEY
  if (!key) throw new Error('OPENROUTER_API_KEY environment variable is not set')
  return key
}

function getModel(): string {
  return process.env.OPENROUTER_MODEL || 'deepseek/deepseek-chat'
}

function carToBrief(car: Car): string {
  return `[${car.id}] ${car.make} ${car.model} ${car.variant} - ₹${car.price}L, ${car.fuelType}, ${car.transmission}, ${car.mileage}${car.fuelType === 'EV' ? 'km/charge' : 'kmpl'}, ${car.bodyType}, ${car.seatingCapacity}-seater, ${car.safetyRating}★ safety, Features: ${car.features.slice(0, 5).join(', ')}`
}

export async function rankCars(
  candidates: Car[],
  context: { query?: string; filters?: ExtractedFilters }
): Promise<ScoredCar[]> {
  const systemPrompt = `You are a car recommendation expert. Your task is to rank cars based on how well they match the user's preferences.

You will receive:
1. User's preferences (query or structured filters)
2. A list of candidate cars with their specs

For each car, assign a match score from 0-100 and provide a brief reasoning (1 sentence) explaining why it fits.

Rules:
- Score should reflect how well the car matches: budget alignment, body type, fuel type, transmission, safety, seating, and any specific feature requests
- Reasoning should be specific to the car, not generic
- Return top cars sorted by score descending
- Consider practical Indian market factors like service network, reliability, fuel costs

Respond ONLY with a valid JSON array. Format:
[
  { "carId": number, "matchScore": number, "reasoning": "string" }
]`

  const userPrompt = `User preferences: ${context.query ? `"${context.query}"` : JSON.stringify(context.filters, null, 2)}

Candidate cars to rank:
${candidates.map(carToBrief).join('\n')}

Return the ranking with scores and reasoning.`

  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getApiKey()}`,
      'HTTP-Referer': process.env.SITE_URL || 'http://localhost:3000',
      'X-Title': 'CarDekho Recommender',
    },
    body: JSON.stringify({
      model: getModel(),
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.2,
      max_tokens: 2000,
      response_format: { type: 'json_object' },
    }),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`OpenRouter API error: ${response.status} - ${text}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) {
    throw new Error('No content in OpenRouter response')
  }

  let parsed: { carId: number; matchScore: number; reasoning: string }[]
  try {
    const parsedObj = JSON.parse(content)
    if (Array.isArray(parsedObj)) {
      parsed = parsedObj
    } else if (parsedObj.rankings) {
      parsed = parsedObj.rankings
    } else if (parsedObj.cars) {
      parsed = parsedObj.cars
    } else {
      parsed = Object.values(parsedObj).filter((v): v is { carId: number; matchScore: number; reasoning: string } =>
        typeof v === 'object' && v !== null && 'carId' in v
      )
    }
  } catch {
    throw new Error('Failed to parse ranking response')
  }

  const carMap = new Map(candidates.map((c) => [c.id, c]))

  const scored: ScoredCar[] = parsed
    .filter((r) => carMap.has(r.carId))
    .map((r) => ({
      ...carMap.get(r.carId)!,
      matchScore: r.matchScore,
      reasoning: r.reasoning,
    }))
    .sort((a, b) => b.matchScore - a.matchScore)

  return scored.slice(0, 4)
}
