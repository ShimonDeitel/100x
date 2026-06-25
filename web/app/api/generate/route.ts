import { NextRequest, NextResponse } from 'next/server'
import { generateApp } from '@/lib/claude'
import type { Complexity } from '@/lib/modelRouter'

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    appName?: string
    description?: string
    category?: string
    monetization?: string
    complexity?: Complexity
    plan?: string
  }
  const {
    appName,
    description,
    category = 'Productivity',
    monetization = 'Monthly subscription',
    complexity = 'standard',
    plan = 'builder',
  } = body

  if (!appName || !description) {
    return NextResponse.json({ error: 'appName and description are required' }, { status: 400 })
  }

  const result = await generateApp({ appName, description, category, monetization, complexity, plan })
  return NextResponse.json(result)
}
