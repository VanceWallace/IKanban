import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { title } = await request.json()

    if (!title) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      )
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      )
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an expert software development prompt generator. Your job is to take a brief feature title and expand it into a detailed, actionable prompt that can be given to Claude Code (an AI coding assistant) to implement the feature.

The prompt should include:
1. A clear description of what needs to be built
2. Key requirements and functionality
3. Technical considerations
4. Suggested approach or architecture
5. Any important edge cases to consider

Make the prompt specific, actionable, and comprehensive enough for an AI to implement the feature successfully.`
        },
        {
          role: 'user',
          content: `Generate a detailed development prompt for implementing this feature: "${title}"`
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    })

    const generatedPrompt = completion.choices[0]?.message?.content

    if (!generatedPrompt) {
      return NextResponse.json(
        { error: 'Failed to generate prompt' },
        { status: 500 }
      )
    }

    return NextResponse.json({ prompt: generatedPrompt })
  } catch (error) {
    console.error('Error generating prompt:', error)
    return NextResponse.json(
      { error: 'Failed to generate prompt', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
