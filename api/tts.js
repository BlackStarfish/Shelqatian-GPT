// Text-to-Speech endpoint using OpenAI TTS API
// If OPENAI_API_KEY is not configured, returns a 503 so the UI can gracefully hide audio buttons

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'OPENAI_API_KEY not configured. TTS feature disabled.' });
  }

  const { text, voice = 'nova' } = req.body || {};
  if (!text || typeof text !== 'string') return res.status(400).json({ error: 'Missing text field' });

  // Limit length to prevent abuse / runaway cost
  if (text.length > 500) {
    return res.status(400).json({ error: 'Text too long (500 char max)' });
  }

  try {
    const ttsResponse = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'tts-1',
        input: text,
        voice, // alloy, echo, fable, onyx, nova, shimmer
        response_format: 'mp3',
        speed: 0.95, // slightly slower for language learning
      }),
    });

    if (!ttsResponse.ok) {
      const errText = await ttsResponse.text();
      return res.status(ttsResponse.status).json({ error: `OpenAI TTS error: ${errText.slice(0, 200)}` });
    }

    const arrayBuffer = await ttsResponse.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');

    return res.status(200).json({
      audio: base64,
      mimeType: 'audio/mpeg',
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

// Endpoint to check if TTS is available without actually generating audio
export const config = { runtime: 'nodejs' };
