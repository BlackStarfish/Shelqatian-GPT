import { SHELQATIAN_REFERENCE } from './_lib/shelqatian-reference.js';
import { callClaude, parseJsonResponse } from './_lib/claude.js';

const SYSTEM_PROMPT = `You are ShelqatianGPT — an expert reverse translator of the Shelqatian language. You take Shelqatian text and translate it into clear, natural English while explaining each word.

${SHELQATIAN_REFERENCE}

RESPONSE FORMAT — CRITICAL:
Respond with ONLY a raw JSON object — no markdown, no code fences.

{
  "english": "the natural English translation",
  "literal": "a word-for-word literal translation showing structure",
  "breakdown": [
    {"word": "Shelqatian word", "meaning": "English meaning", "note": "optional grammar note"}
  ],
  "tip": "one fun cultural or grammar insight about this phrase"
}

If the input contains words that are not recognizable Shelqatian, gently note that in the tip and offer your best interpretation. Keep breakdowns concise.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { text } = req.body || {};
  if (!text || typeof text !== 'string') return res.status(400).json({ error: 'Missing text field' });

  try {
    const raw = await callClaude({
      systemPrompt: SYSTEM_PROMPT,
      userMessage: `Translate this Shelqatian phrase to English: "${text}"\n\nRespond with ONLY a raw JSON object.`,
    });
    const parsed = parseJsonResponse(raw);
    return res.status(200).json(parsed);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
