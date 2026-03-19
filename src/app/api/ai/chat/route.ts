export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { groq } from '@/lib/groq'

export async function POST(request: Request) {
  try {
    const { message, history = [] } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Save user message to DB
    await prisma.chatMessage.create({
      data: {
        role: 'user',
        content: message,
      },
    })

    // Prepare history for Groq (OpenAI format)
    const messages = [
      { role: 'system', content: 'You are Coach AI, a professional fitness and health assistant. Provide encouraging, expert advice.' },
      ...history.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      })),
      { role: 'user', content: message }
    ]

    const completion = await groq.chat.completions.create({
      messages: messages as any,
      model: 'llama-3.3-70b-versatile',
      max_tokens: 500,
    })

    const text = completion.choices[0]?.message?.content || "I'm having trouble responding right now. Let's try again in a moment!"

    // Save assistant message to DB
    await prisma.chatMessage.create({
      data: {
        role: 'assistant',
        content: text,
      },
    })

    return NextResponse.json({ text })
  } catch (error) {
    console.error('Error in AI chat:', error)
    return NextResponse.json({ error: 'Failed to chat with AI' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const messages = await prisma.chatMessage.findMany({
      orderBy: { createdAt: 'asc' },
      take: 50,
    })
    return NextResponse.json(messages)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
  }
}
