export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const workouts = await prisma.workout.findMany({
      orderBy: {
        date: 'desc',
      },
    })
    return NextResponse.json(workouts)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch workouts' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { activityType, duration, date } = body

    if (!activityType || !duration) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const workout = await prisma.workout.create({
      data: {
        activityType,
        duration: parseInt(duration),
        date: date ? new Date(date) : new Date(),
      },
    })

    return NextResponse.json(workout)
  } catch (error) {
    console.error('Error creating workout:', error)
    return NextResponse.json({ error: 'Failed to create workout' }, { status: 500 })
  }
}
