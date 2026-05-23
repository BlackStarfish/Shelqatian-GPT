# ShelqatianGPT — 2026 Official Edition

A full-featured Shelqatian language learning app built for the Xi Iota GAP Juneteenth workshop and beyond.

**Now updated with the complete 2026 official vocabulary expansion** — including ratified months, days of the week, weather, transportation, health, government & law, family, expanded emotions, sports, and finance vocabulary. Plus dialect notes for all three founding regions (🟦 Midwest / 🟥 Atlanta / 🟧 Houston).

## ✨ Features

**🌍 Translate Mode** — Type any English phrase, get a Shelqatian translation with word-by-word grammar breakdown, pronunciation guide, and cultural tip.

**🔄 Reverse Mode** — Paste any Shelqatian phrase and get a natural English translation plus a word-for-word literal breakdown.

**📇 Flashcards** — 24 vocabulary categories with tappable flip cards: greetings, days, months, weather, family, government, health, transportation, emotions, food, colors, love, work, and more. Shuffle mode included.

**🎯 Quiz Me** — AI-generated Duolingo-style quizzes with 3 difficulty levels. Multiple choice, fill-in-the-blank, and matching. Streak tracking and explanations on every answer.

**🔊 Audio** — Tap any speaker icon to hear Shelqatian pronunciation (optional, requires OpenAI key).

---

## 🆕 2026 Language Update

All four AI features now know:
- **Months ratified:** Janashia, Febrashia, Marze, Aprille, Mai, Juñata (retains Spanish ñ), Juliata, Augou, Septai, Octai, Novai, Decai
- **Weekend synonyms ratified:** Findashia / Restadi (interchangeable)
- **Days of the week:** Lunedi, Martedi, Miercedi, Juevedi, Viernedi, Sabadi, Domedi
- **Times of day:** Mornashia, Mediadi, Tardashia, Solvibe, Nokta, Noktavie
- **12 new vocabulary categories** with hundreds of new words
- **Productive endings** (-ashia, -shiance, -cel, -klashia, -vie, -zot, -di) for natural word-building
- **Dialect variants** for all three founding regions in casual register
- **Government & Law vocabulary** kept uniform across regions to preserve official integrity

To add or refine more vocabulary, edit `api/_lib/shelqatian-reference.js` — one file powers all four AI features.

---

## 🚀 Quick Start

### 1. Prerequisites

- **Node.js 18+** ([download](https://nodejs.org/))
- **Anthropic API key** ([console.anthropic.com](https://console.anthropic.com/)) — required
- **OpenAI API key** ([platform.openai.com](https://platform.openai.com/api-keys)) — optional, only for audio
- **Vercel account** for deployment ([vercel.com](https://vercel.com))

### 2. Install

```bash
npm install
```

### 3. Add your API keys

```bash
cp .env.example .env.local
```

Open `.env.local` and add your real keys. `OPENAI_API_KEY` is optional — without it the audio buttons just won't appear.

### 4. Run locally

Install Vercel CLI once:
```bash
npm install -g vercel
```

Then run the full app (frontend + serverless functions):
```bash
vercel dev
```

Opens at `http://localhost:3000`.

---

## 🌐 Deploy to Vercel (for the workshop)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com), click "Add New Project"
3. Import your repo
4. **CRITICAL:** Add environment variables before deploying:
   - `ANTHROPIC_API_KEY` → your Anthropic key
   - `OPENAI_API_KEY` → your OpenAI key (optional, for audio)
5. Click Deploy
6. You get a public URL like `shelqatian-gpt.vercel.app` — share this in the Zoom chat!

**Anyone with the link can use it. No sign-in required.** Costs flow through your API accounts.

### 💰 Cost expectations

For a 75-min workshop with 30 active users:
- Anthropic API: ~$3–8
- OpenAI TTS (if enabled): ~$0.50–2
- Vercel hosting: free tier is plenty

Set spending limits in both consoles for peace of mind.

---

## 🧰 Using This with Claude Code

To customize or extend this app, run `claude` in this folder and try:

> "I want to add a new vocabulary category for [topic]. Update `src/data/vocabulary.js` and make sure the flashcards mode shows it."

> "Add a new mode called 'Conversation' that lets two people practice a dialog in Shelqatian. Create `src/modes/ConversationMode.jsx` and add it to the tab bar in `src/App.jsx`."

> "Change the color scheme to match Theta Nu Xi's official colors (purple, silver, white)."

> "Add a 'Dialect Detector' mode that takes Shelqatian input and tells the user which regional dialect it sounds like (Midwest, Atlanta, or Houston) based on word choice."

> "Add a podcast mode that generates a two-person audio dialog about a Shelqatian topic using OpenAI TTS with two different voices."

---

## 📁 Project Structure

```
shelqatian-gpt/
├── api/
│   ├── _lib/
│   │   ├── shelqatian-reference.js   ← All Shelqatian vocab + grammar (edit me!)
│   │   └── claude.js                  ← Shared Anthropic API wrapper
│   ├── translate.js                   ← English → Shelqatian
│   ├── reverse.js                     ← Shelqatian → English
│   ├── quiz.js                        ← AI-generated quiz questions
│   └── tts.js                         ← Text-to-speech (OpenAI)
├── src/
│   ├── components/
│   │   └── AudioButton.jsx
│   ├── data/
│   │   └── vocabulary.js              ← Flashcards database (24 categories)
│   ├── modes/
│   │   ├── TranslateMode.jsx
│   │   ├── ReverseMode.jsx
│   │   ├── FlashcardsMode.jsx
│   │   └── QuizMode.jsx
│   ├── App.jsx                        ← Shell with tab navigation
│   ├── main.jsx
│   └── index.css
├── public/
│   └── favicon.svg
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .env.example
└── .gitignore
```

---

## 🎨 Workshop Usage Tips

- **Section 4 of your workshop:** Drop the public link in Zoom chat. Encourage sisters to try Translate mode first, then copy their favorite phrase into Mentimeter.
- **Show off the new categories:** When demoing flashcards, highlight Government & Law (your founding role!) and Months (recently ratified).
- **Closing activity:** Have everyone open Quiz Me in breakout rooms and quiz each other for 5 minutes.
- **Take-home tool:** Flashcards mode is perfect for sisters who want to keep studying after the workshop.
- **Backup plan:** Keep your Adobe slides ready with 3-4 pre-translated phrases in case of internet issues.

---

## 🔧 Troubleshooting

**"API key not configured"** → Check `.env.local` exists with the right variable names, and restart dev server.

**Audio buttons not showing** → That's expected if `OPENAI_API_KEY` isn't set. Add it to Vercel env vars to enable.

**Translations look weird** → Edit `api/_lib/shelqatian-reference.js` to add more vocabulary or refine grammar rules. All four AI features use this shared file.

**New ratified vocabulary** → When the Founding Members ratify more vocabulary, update `api/_lib/shelqatian-reference.js` and `src/data/vocabulary.js` in one commit. The entire app will reflect the change.

---

Built with love for the Shelqatian language community. **Hotashia!** 💛

*Tal vibe versa cel at tel tierra qiz greet Shelqatian.*
