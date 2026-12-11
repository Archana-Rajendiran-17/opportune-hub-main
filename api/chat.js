export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY is missing in Vercel environment variables.' });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const allowed = messages
    .filter(message => message?.role === 'user' || message?.role === 'assistant')
    .slice(-20)
    .map(message => ({
      role: message.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(message.content).slice(0, 8000) }]
    }))
    .filter(message => message.parts[0].text.trim());

  if (!allowed.length) return res.status(400).json({ error: 'A message is required.' });

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: 'You are Opportune AI Coach, a helpful placement, career, resume, interview, DSA, and technology advisor. Answer directly and clearly. Use practical examples, concise steps, and follow the conversation context. Ask a focused clarifying question only when the missing detail is truly necessary.' }]
        },
        contents: allowed,
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || `Gemini returned status ${response.status}` });
    }

    const reply = data?.candidates?.[0]?.content?.parts
      ?.map(part => part.text || '')
      .join('')
      .trim();

    if (!reply) return res.status(502).json({ error: 'Gemini returned an empty response.' });
    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(502).json({ error: `Could not reach Gemini: ${error.message}` });
  }
}
