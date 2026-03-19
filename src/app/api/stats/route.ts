export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { startOfWeek, endOfWeek, differenceInDays } from 'date-fns'

export async function GET() {
  try {
    const workouts = await prisma.workout.findMany({
      orderBy: { date: 'desc' },
    })

    if (workouts.length === 0) {
      return NextResponse.json({
        streak: 0,
        workoutsThisWeek: 0,
        mostFrequentActivity: 'None',
        totalMinutes: 0,
      })
    }

    // 1. Total minutes
    const totalMinutes = workouts.reduce((sum: number, w: any) => sum + w.duration, 0)

    // 2. Workouts this week
    const now = new Date()
    const weekStart = startOfWeek(now)
    const weekEnd = endOfWeek(now)
    const workoutsThisWeek = workouts.filter(
      (w: any) => w.date >= weekStart && w.date <= weekEnd
    ).length

    // 3. Most frequent activity
    const activityCounts: Record<string, number> = {}
    workouts.forEach((w: any) => {
      activityCounts[w.activityType] = (activityCounts[w.activityType] || 0) + 1
    })
    const mostFrequentActivity = Object.entries(activityCounts).sort(
      (a, b) => b[1] - a[1]
    )[0][0]

    // 4. Current streak (consecutive days)
    let streak = 0
    const uniqueDates = Array.from(
      new Set(workouts.map((w: any) => new Date(w.date).toDateString()))
    ).map((d: any) => new Date(d))
    
    uniqueDates.sort((a, b) => b.getTime() - a.getTime())

    if (uniqueDates.length > 0) {
      const today = new Date().toDateString()
      const lastWorkoutDate = uniqueDates[0]
      const diffFromToday = differenceInDays(new Date(today), lastWorkoutDate)

      if (diffFromToday <= 1) {
        streak = 1
        for (let i = 0; i < uniqueDates.length - 1; i++) {
          const diff = differenceInDays(uniqueDates[i], uniqueDates[i + 1])
          if (diff === 1) {
            streak++
          } else {
            break
          }
        }
      }
    }

    return NextResponse.json({
      streak,
      workoutsThisWeek,
      mostFrequentActivity,
      totalMinutes,
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}
