import { SHELQATIAN_REFERENCE } from './_lib/shelqatian-reference.js';
import { callClaude, parseJsonResponse } from './_lib/claude.js';

const SYSTEM_PROMPT = `You are ShelqatianGPT Quiz Master — you generate fun, varied quiz questions for Shelqatian language learners.

${SHELQATIAN_REFERENCE}

QUESTION TYPES (pick ONE per question randomly):
1. multiple_choice_en_to_sh: Show English phrase, 4 Shelqatian options, pick correct one
2. multiple_choice_sh_to_en: Show Shelqatian phrase, 4 English options, pick correct one
3. fill_in_blank: Show a Shelqatian sentence with one word missing as "___", provide 4 word options
4. match_word: Show 4 Shelqatian words and ask which one means a specific English meaning

DIFFICULTY LEVELS:
- beginner: greetings, basic pronouns (Tal, Tel), simple verbs (vibe, ex), Pos/Neg
- intermediate: questions, compound words with "at", food/colors, numbers
- advanced: complex sentences, multiple grammar rules combined, idiomatic phrases

RESPONSE FORMAT — CRITICAL:
Respond with ONLY a raw JSON object.

{
  "type": "multiple_choice_en_to_sh",
  "question": "the question prompt",
  "options": ["option A", "option B", "option C", "option D"],
  "correctIndex": 0,
  "explanation": "why this is correct + a teaching tip"
}

Make sure:
- All 4 options are plausible (not obvious throwaways)
- The correct answer position varies (don't always make it index 0)
- Question prompts are clear and friendly
- Explanation teaches something useful, not just "this is the answer"`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { difficulty = 'beginner', previousQuestions = [] } = req.body || {};

  const recentList = previousQuestions.length
    ? `\n\nAvoid repeating these recent questions:\n${previousQuestions.slice(-5).map((q, i) => `${i + 1}. ${q}`).join('\n')}`
    : '';

  try {
    const raw = await callClaude({
      systemPrompt: SYSTEM_PROMPT,
      userMessage: `Generate ONE ${difficulty}-level Shelqatian quiz question. Pick a random question type. Make it engaging.${recentList}\n\nRespond with ONLY a raw JSON object.`,
    });
    const parsed = parseJsonResponse(raw);

    // Validate the response structure
    if (!parsed.question || !Array.isArray(parsed.options) || parsed.options.length !== 4) {
      throw new Error('Invalid quiz format from model');
    }
    if (typeof parsed.correctIndex !== 'number' || parsed.correctIndex < 0 || parsed.correctIndex > 3) {
      throw new Error('Invalid correctIndex');
    }

    return res.status(200).json(parsed);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
