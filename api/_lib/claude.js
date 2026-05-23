// Shared utility for calling the Anthropic API and parsing JSON responses

export async function callClaude({ systemPrompt, userMessage, maxTokens = 1024 }) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY not configured on server');

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    }),
  });

  const data = await response.json();

  if (!response.ok || data.type === 'error') {
    const msg = data?.error?.message || `Anthropic API ${response.status}`;
    throw new Error(msg);
  }

  const raw = data.content?.[0]?.text || '';
  if (!raw) throw new Error('Empty response from model');

  return raw;
}

export function parseJsonResponse(raw) {
  // Try direct parse first
  try {
    return JSON.parse(raw.trim());
  } catch {
    // Strip markdown fences and extract first JSON object
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error(`No JSON found in response: ${raw.slice(0, 150)}`);
    return JSON.parse(match[0].replace(/`/g, '').trim());
  }
}
