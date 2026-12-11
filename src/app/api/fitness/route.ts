import { NextResponse } from 'next/server'
import { getFitnessData } from '@/lib/fitness/google-fit'

export async function GET() {
  try {
    const result = await getFitnessData()
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json(
      { data: null, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
