import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { model } from '@/lib/gemini'

export async function POST(request: Request) {
  try {
    const { message, history = [] } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Save user message to DB (Optional bonus)
    await prisma.chatMessage.create({
      data: {
        role: 'user',
        content: message,
      },
    })

    // Prepare history for Gemini
    const chat = model.startChat({
      history: history.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
      generationConfig: {
        maxOutputTokens: 500,
      },
    })

    const result = await chat.sendMessage(message)
    const response = await result.response
    const text = response.text()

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
