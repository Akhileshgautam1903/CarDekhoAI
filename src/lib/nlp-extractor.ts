import { ExtractedFilters } from '@/types'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

function getApiKey(): string {
  const key = process.env.OPENROUTER_API_KEY
  if (!key) throw new Error('OPENROUTER_API_KEY environment variable is not set')
  return key
}

function getModel(): string {
  return process.env.OPENROUTER_MODEL || 'deepseek/deepseek-chat'
}

export async function extractFiltersFromNLP(query: string): Promise<ExtractedFilters> {
  const systemPrompt = `You are a car preference extractor. Given a user's natural language query about a car, extract structured preferences as JSON.

Rules:
- budgetMin and budgetMax are in lakhs (e.g., 15 means 15 lakhs = ₹1,500,000)
- If user says "under X lakhs", set budgetMax = X
- If user says "above X lakhs", set budgetMin = X
- bodyType must be one of: "Hatchback", "Sedan", "SUV", "MUV", "Coupe", "Convertible" or null
- fuelType must be one of: "Petrol", "Diesel", "EV", "Hybrid", "CNG" or null
- transmission must be one of: "Manual", "Automatic", "CVT", "DCT" or null
- usage must be one of: "daily_commute", "family", "offroad", "performance", "city" or null
- features should be an array of strings like ["sunroof", "safety", "mileage", "automatic", "7 seater", "4x4", "ADAS", "360 camera", "ventilated seats"]
- safetyMin should be a number 1-5 if they mention safety requirements
- seatingMin should be a number if they mention seating capacity

Respond ONLY with valid JSON. No explanation, no markdown.`

  const userPrompt = `Extract car preferences from this query: "${query}"`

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
      temperature: 0.1,
      max_tokens: 500,
      response_format: { type: 'json_object' },
    }),
  })

  if (!response.ok) {
    throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) {
    throw new Error('No content in OpenRouter response')
  }

  const parsed: ExtractedFilters = JSON.parse(content)
  return parsed
}
