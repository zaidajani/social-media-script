import { OpenAI } from 'openai';
import { NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { type, topic, platform, niche } = await req.json();

    if (type === 'predict') {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a social media trend forecaster. Predict 5-6 highly specific, viral-potential trending topics for social media right now. Focus on niches like Tech, Lifestyle, Finance, or AI. Return a JSON object with a "trends" key, which is an array of objects with "title", "reason" (why it will trend), and "niche".',
          },
          {
            role: 'user',
            content: `Predict trending topics for ${niche || 'all niches'} in ${new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })}.`,
          },
        ],
        temperature: 0.8,
        response_format: { type: 'json_object' },
      });

      return NextResponse.json(JSON.parse(response.choices[0].message.content || '{"trends": []}'));
    }

    if (type === 'script') {
      if (!topic || !platform) {
        return NextResponse.json({ error: 'Topic and platform are required' }, { status: 400 });
      }

      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an expert short-form video scriptwriter for ${platform}. Your scripts are high-retention, engaging, and optimized for virality. Include hook, body, and call to action. Use visual cues in [brackets].`,
          },
          {
            role: 'user',
            content: `Write a viral video script for ${platform} about: "${topic}". Target audience: interested in ${niche || 'general'}. Keep it under 60 seconds.`,
          },
        ],
        temperature: 0.7,
      });

      return NextResponse.json({ script: response.choices[0].message.content });
    }

    return NextResponse.json({ error: 'Invalid request type' }, { status: 400 });
  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json(
      { error: 'Failed to generate content. Please try again.' },
      { status: 500 }
    );
  }
}

