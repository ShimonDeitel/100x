import { NextRequest, NextResponse } from 'next/server'
import { generateAppStoreAssets } from '@/lib/claude'

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    appName?: string
    description?: string
    category?: string
  }
  const { appName, description, category = 'Productivity' } = body

  if (!appName || !description) {
    return NextResponse.json({ error: 'appName and description are required' }, { status: 400 })
  }

  const result = await generateAppStoreAssets({ appName, description, category })
  return NextResponse.json(result)
}
