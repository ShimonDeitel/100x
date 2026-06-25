import { NextRequest, NextResponse } from 'next/server'
import { triggerBuild } from '@/lib/github'

export async function POST(req: NextRequest) {
  const body = await req.json() as { swiftCode?: string; appName?: string }
  const { swiftCode = '', appName = '' } = body
  const result = await triggerBuild(swiftCode, appName)
  return NextResponse.json(result)
}
