import { NextResponse } from 'next/server'
import { generateAppIdea } from '@/lib/claude'

export async function POST() {
  const result = await generateAppIdea()
  return NextResponse.json(result)
}
