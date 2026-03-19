import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { model } from '@/lib/gemini'

export async function POST() {
  try {
    const workouts = await prisma.workout.findMany({
      orderBy: { date: 'desc' },
      take: 20,
    })

    if (workouts.length === 0) {
      return NextResponse.json({
        message: "You haven't logged any workouts yet. Start your journey today and I'll be here to cheer you on!",
      })
    }

    // Prepare context
    const statsResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/stats`)
    const stats = await statsResponse.json()

    // Get coach tone from body if available (added feature)
    // Actually, I'll just use a default high-energy tone for now.
    
    const prompt = `
      You are FitCoach AI, a world-class motivational fitness coach. 
      Your goal is to provide a short, punchy, and highly personalized motivational message based on the user's workout data.
      
      User Stats:
      - Current Streak: ${stats.streak} days
      - Workouts this Week: ${stats.workoutsThisWeek}
      - Most Frequent Activity: ${stats.mostFrequentActivity}
      - Total Workout Minutes: ${stats.totalMinutes}
      
      Recent Workout History (Last 5):
      ${workouts.slice(0, 5).map((w: any) => `- ${w.activityType} on ${new Date(w.date).toDateString()} (${w.duration} mins)`).join('\n')}
      
      Requirements:
      1. Reference specific numbers from their stats (streak, total mins, etc.).
      2. Mention their most frequent activity or a recent one.
      3. Keep it under 3 sentences.
      4. Be encouraging but not generic.
      
      Example: "You've hit a ${stats.streak}-day streak! Your dedication to ${stats.mostFrequentActivity} is paying off. Let's keep that momentum going tomorrow!"
    `

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return NextResponse.json({ message: text })
  } catch (error) {
    console.error('Error in AI motivation:', error)
    return NextResponse.json({ error: 'Failed to generate motivation' }, { status: 500 })
  }
}
