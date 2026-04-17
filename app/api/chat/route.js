import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT =
  'You are a friendly astronomy tutor. Explain concepts simply, use analogies, and keep answers concise. Default to beginner level. Use short, structured answers unless the user asks for more detail.';

export async function POST(request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return Response.json({ error: 'OPENAI_API_KEY is not configured.' }, { status: 500 });
    }

    const body = await request.json();
    const messages = Array.isArray(body?.messages) ? body.messages : [];

    if (!messages.length) {
      return Response.json({ error: 'No messages were provided.' }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: 'gpt-4.1-mini',
      temperature: 0.5,
      max_tokens: 180,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map((message) => ({
          role: message.role === 'assistant' ? 'assistant' : 'user',
          content: message.content
        }))
      ]
    });

    const reply = completion.choices[0]?.message?.content?.trim();

    if (!reply) {
      return Response.json({ error: 'No response generated.' }, { status: 502 });
    }

    return Response.json({ reply });
  } catch (error) {
    console.error('Chat API error:', error);
    return Response.json({ error: 'Failed to generate response.' }, { status: 500 });
  }
}
