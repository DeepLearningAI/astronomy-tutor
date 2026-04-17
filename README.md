# Astronomy Tutor (Next.js + OpenAI)

A minimal, lightweight astronomy tutor chatbot web app built with **Next.js App Router** and the **OpenAI API**.

## Features

- Single-page chat interface
- Beginner-friendly astronomy tutor behavior
- Short, structured responses by default
- 3 starter questions
- Loading and basic error states
- Minimal dependency footprint for fast Vercel deploys

## 1) Install dependencies

```bash
npm install
```

## 2) Set environment variables

Copy `.env.example` to `.env.local` and set your API key:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

## 3) Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 4) Deploy to Vercel

1. Push this project to GitHub.
2. In Vercel, import the repository.
3. Add environment variable:
   - `OPENAI_API_KEY`
4. Deploy.

No extra configuration is required.

---

## API details

- Endpoint: `POST /api/chat`
- Body:

```json
{
  "messages": [
    { "role": "user", "content": "What is a black hole?" }
  ]
}
```

The API route injects this system prompt:

> You are a friendly astronomy tutor. Explain concepts simply, use analogies, and keep answers concise.

It also keeps token usage low using a smaller model and a low `max_tokens` setting.
