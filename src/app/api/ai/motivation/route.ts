export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { groq } from '@/lib/groq'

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

    // Get stats from the DB directly instead of a self-fetch for efficiency/stability
    // Prepare context
    const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0)
    const activeDays = new Set(workouts.map(w => new Date(w.date).toDateString())).size

    const prompt = `
      You are FitCoach AI, a world-class motivational fitness coach. 
      Your goal is to provide a short, punchy, and highly personalized motivational message based on the user's workout data.
      
      User Stats:
      - Total active days: ${activeDays}
      - Total Workout Minutes: ${totalMinutes}
      
      Recent Workout History (Last 5):
      ${workouts.slice(0, 5).map((w: any) => `- ${w.activityType} on ${new Date(w.date).toDateString()} (${w.duration} mins)`).join('\n')}
      
      Requirements:
      1. Reference specific numbers from their stats.
      2. Mention a recent activity.
      3. Keep it under 3 sentences.
      4. Be encouraging but not generic.
    `

    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.3-70b-versatile',
      max_tokens: 150,
    })

    const text = completion.choices[0]?.message?.content || "Keep up the great work! You're making progress every single day."

    return NextResponse.json({ message: text })
  } catch (error) {
    console.error('Error in AI motivation:', error)
    return NextResponse.json({ error: 'Failed to generate motivation' }, { status: 500 })
  }
}
