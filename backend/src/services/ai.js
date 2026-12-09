const fetch = require('node-fetch');

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'openrouter/auto';

async function getAIResponse(userMessage, history = []) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return 'AI is not configured. Please add OPENROUTER_API_KEY to backend/.env';
  }

  const messages = [
    {
      role: 'system',
      content: 'You are a helpful AI assistant. Be concise, friendly, and helpful. Answer in the same language as the user.'
    },
    ...history.slice(-10).map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: userMessage }
  ];

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:5173',
        'X-Title': 'AI Integration App'
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('OpenRouter error:', err);
      return `AI error: ${response.status}. Check your API key or try again.`;
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content?.trim() || 'Sorry, no response from AI.';
  } catch (err) {
    console.error('AI fetch failed:', err);
    return 'AI is temporarily unavailable. Please try again.';
  }
}

module.exports = { getAIResponse };