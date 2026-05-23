import { useState } from 'react';
import TranslateMode from './modes/TranslateMode.jsx';
import ReverseMode from './modes/ReverseMode.jsx';
import FlashcardsMode from './modes/FlashcardsMode.jsx';
import QuizMode from './modes/QuizMode.jsx';

const MODES = [
  { id: 'translate', label: 'Translate', icon: '🌍', accent: '#c8903a' },
  { id: 'reverse', label: 'Reverse', icon: '🔄', accent: '#c4a4ff' },
  { id: 'flashcards', label: 'Flashcards', icon: '📇', accent: '#a4dcb4' },
  { id: 'quiz', label: 'Quiz Me', icon: '🎯', accent: '#ffb4b4' },
];

export default function App() {
  const [mode, setMode] = useState('translate');
  const active = MODES.find(m => m.id === mode);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0a1a 40%, #0a1520 100%)',
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: '#f0e8d8',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '0 16px 40px',
    }}>
      <header style={{
        width: '100%',
        maxWidth: 720,
        textAlign: 'center',
        padding: '32px 0 20px',
        marginBottom: 20,
      }}>
        <div style={{
          fontSize: 11,
          letterSpacing: '0.3em',
          color: active.accent,
          textTransform: 'uppercase',
          marginBottom: 8,
          transition: 'color 0.3s',
        }}>
          ✦ Shelqatian Language Institute ✦
        </div>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          fontWeight: 700,
          background: `linear-gradient(135deg, ${active.accent} 0%, #f5d78a 50%, ${active.accent} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: '0 0 8px',
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          transition: 'all 0.3s',
        }}>
          ShelqatianGPT
        </h1>
        <p style={{
          color: 'rgba(240,232,216,0.55)',
          fontSize: 13,
          letterSpacing: '0.1em',
          margin: 0,
          fontStyle: 'italic',
        }}>
          Tel linuasia at shékklashian — The Shelqatian Language
        </p>
      </header>

      {/* Mode tabs */}
      <nav style={{
        width: '100%',
        maxWidth: 720,
        display: 'flex',
        gap: 6,
        padding: '6px',
        background: 'rgba(15,15,30,0.6)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 16,
        marginBottom: 32,
        flexWrap: 'wrap',
      }}>
        {MODES.map(m => {
          const isActive = m.id === mode;
          return (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              style={{
                flex: '1 1 auto',
                minWidth: 0,
                background: isActive ? `${m.accent}20` : 'transparent',
                border: `1px solid ${isActive ? `${m.accent}50` : 'transparent'}`,
                borderRadius: 10,
                padding: '10px 12px',
                color: isActive ? m.accent : 'rgba(240,232,216,0.55)',
                fontSize: 13,
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                letterSpacing: '0.02em',
              }}
            >
              <span style={{ fontSize: 15 }}>{m.icon}</span>
              <span>{m.label}</span>
            </button>
          );
        })}
      </nav>

      <main style={{ width: '100%', maxWidth: 720 }}>
        {mode === 'translate' && <TranslateMode />}
        {mode === 'reverse' && <ReverseMode />}
        {mode === 'flashcards' && <FlashcardsMode />}
        {mode === 'quiz' && <QuizMode />}
      </main>

      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1); opacity: 1; } }
        button:hover:not(:disabled) { filter: brightness(1.1); }
      `}</style>
    </div>
  );
}
