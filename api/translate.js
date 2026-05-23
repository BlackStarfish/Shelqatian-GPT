import { SHELQATIAN_REFERENCE } from './_lib/shelqatian-reference.js';
import { callClaude, parseJsonResponse } from './_lib/claude.js';

const SYSTEM_PROMPT = `You are ShelqatianGPT — an expert translator of the Shelqatian language. You translate English into Shelqatian and explain the grammar.

${SHELQATIAN_REFERENCE}

RESPONSE FORMAT — CRITICAL:
Respond with ONLY a raw JSON object — no markdown, no code fences, no surrounding text.

{
  "shelqatian": "the full Shelqatian translation",
  "pronunciation": "phonetic pronunciation guide",
  "breakdown": [
    {"word": "Shelqatian word", "meaning": "English meaning", "note": "optional grammar note"}
  ],
  "tip": "one fun cultural or grammar insight"
}

Keep breakdowns concise (3-7 entries max). Always be encouraging.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { text } = req.body || {};
  if (!text || typeof text !== 'string') return res.status(400).json({ error: 'Missing text field' });

  try {
    const raw = await callClaude({
      systemPrompt: SYSTEM_PROMPT,
      userMessage: `Translate this to Shelqatian: "${text}"\n\nRespond with ONLY a raw JSON object.`,
    });
    const parsed = parseJsonResponse(raw);
    return res.status(200).json(parsed);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
