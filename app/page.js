'use client';

import { useState } from 'react';

const STARTER_QUESTIONS = [
  'What is a black hole?',
  'Why do stars shine?',
  'How big is our solar system?'
];

export default function Home() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I\'m your astronomy tutor. Ask me anything about space 🌌'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function sendMessage(text) {
    const content = text.trim();
    if (!content || loading) return;

    const updatedMessages = [...messages, { role: 'user', content }];
    setMessages(updatedMessages);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages
            .filter((message) => message.role === 'user' || message.role === 'assistant')
            .map((message) => ({ role: message.role, content: message.content }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setError(err.message || 'Unable to get a response right now.');
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <main className="page">
      <section className="chat-card">
        <header className="chat-header">
          <h1>Astronomy Tutor</h1>
          <p>Beginner-friendly space explanations in short, clear steps.</p>
        </header>

        <div className="chat-window" aria-live="polite">
          {messages.map((message, index) => (
            <article key={index} className={`bubble ${message.role}`}>
              <span className="role">{message.role === 'user' ? 'You' : 'Tutor'}</span>
              <p>{message.content}</p>
            </article>
          ))}

          {loading && <p className="loading">Tutor is thinking…</p>}
        </div>

        {error && <p className="error">{error}</p>}

        <div className="suggestions">
          {STARTER_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              className="suggestion"
              onClick={() => sendMessage(question)}
              disabled={loading}
            >
              {question}
            </button>
          ))}
        </div>

        <form className="chat-input" onSubmit={handleSubmit}>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask a question about space..."
            disabled={loading}
            aria-label="Message"
          />
          <button type="submit" disabled={loading || !input.trim()}>
            Send
          </button>
        </form>
      </section>
    </main>
  );
}
