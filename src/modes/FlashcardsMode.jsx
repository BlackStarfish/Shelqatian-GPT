import { useState, useEffect } from 'react';
import { VOCABULARY, CATEGORY_KEYS } from '../data/vocabulary.js';
import AudioButton from '../components/AudioButton.jsx';

export default function FlashcardsMode() {
  const [category, setCategory] = useState(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [words, setWords] = useState([]);

  useEffect(() => {
    if (category) {
      const base = [...VOCABULARY[category].words];
      if (shuffled) base.sort(() => Math.random() - 0.5);
      setWords(base);
      setIndex(0);
      setFlipped(false);
    }
  }, [category, shuffled]);

  const next = () => {
    setFlipped(false);
    setTimeout(() => setIndex(i => (i + 1) % words.length), 150);
  };
  const prev = () => {
    setFlipped(false);
    setTimeout(() => setIndex(i => (i - 1 + words.length) % words.length), 150);
  };

  if (!category) {
    return (
      <div>
        <div style={{ background: 'rgba(100,200,150,0.06)', border: '1px solid rgba(100,200,150,0.2)', borderRadius: 16, padding: '24px 28px', marginBottom: 28 }}>
          <p style={{ margin: '0 0 8px', fontSize: 16, color: '#f0e8d8', lineHeight: 1.6 }}>
            📇 Pick a category to start studying. Tap the card to flip. Use 🔊 to hear pronunciation.
          </p>
          <p style={{ margin: 0, fontSize: 13, color: 'rgba(240,232,216,0.5)', lineHeight: 1.5 }}>
            Perfect for daily fluency practice — works great offline once loaded.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
          {CATEGORY_KEYS.map(key => {
            const cat = VOCABULARY[key];
            return (
              <button key={key} onClick={() => setCategory(key)} style={{
                background: 'rgba(15,15,30,0.8)',
                border: '1px solid rgba(100,200,150,0.2)',
                borderRadius: 14,
                padding: '20px 16px',
                color: '#a4dcb4',
                cursor: 'pointer',
                fontFamily: 'inherit',
                textAlign: 'left',
                transition: 'all 0.2s',
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{cat.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#f0e8d8', marginBottom: 4 }}>{cat.name}</div>
                <div style={{ fontSize: 12, color: 'rgba(164,220,180,0.7)' }}>{cat.words.length} words</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const word = words[index];
  if (!word) return null;
  const cat = VOCABULARY[category];

  return (
    <div>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, gap: 12, flexWrap: 'wrap' }}>
        <button onClick={() => setCategory(null)} style={{ background: 'rgba(100,200,150,0.08)', border: '1px solid rgba(100,200,150,0.25)', borderRadius: 8, padding: '6px 12px', color: '#a4dcb4', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}>← All Categories</button>
        <div style={{ fontSize: 12, color: 'rgba(164,220,180,0.7)', letterSpacing: '0.05em' }}>
          {cat.icon} {cat.name} · <strong style={{ color: '#a4dcb4' }}>{index + 1}/{words.length}</strong>
        </div>
        <button onClick={() => setShuffled(s => !s)} style={{ background: shuffled ? 'rgba(100,200,150,0.2)' : 'rgba(100,200,150,0.08)', border: '1px solid rgba(100,200,150,0.25)', borderRadius: 8, padding: '6px 12px', color: '#a4dcb4', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}>{shuffled ? '🔀 Shuffled' : '🔀 Shuffle'}</button>
      </div>

      {/* Progress bar */}
      <div style={{ background: 'rgba(100,200,150,0.1)', height: 3, borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
        <div style={{ background: 'linear-gradient(90deg, #4cb085, #a4dcb4)', height: '100%', width: `${((index + 1) / words.length) * 100}%`, transition: 'width 0.3s' }} />
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped(f => !f)}
        style={{
          background: flipped ? 'linear-gradient(135deg, rgba(50,100,80,0.4), rgba(20,40,30,0.6))' : 'linear-gradient(135deg, rgba(80,60,30,0.4), rgba(40,30,15,0.6))',
          border: `1px solid ${flipped ? 'rgba(100,200,150,0.4)' : 'rgba(255,180,50,0.3)'}`,
          borderRadius: 24,
          padding: '60px 30px',
          minHeight: 280,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          textAlign: 'center',
          transition: 'all 0.3s',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          marginBottom: 24,
          position: 'relative',
        }}
      >
        <div style={{ fontSize: 10, letterSpacing: '0.3em', color: flipped ? 'rgba(164,220,180,0.5)' : 'rgba(200,144,58,0.5)', textTransform: 'uppercase', marginBottom: 20 }}>
          {flipped ? 'English' : 'Shelqatian'}
        </div>
        <div style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 700, color: flipped ? '#a4dcb4' : '#f5d78a', lineHeight: 1.2, marginBottom: 16, letterSpacing: '-0.01em' }}>
          {flipped ? word.english : word.shelqatian}
        </div>
        {!flipped && word.pronunciation && (
          <div style={{ fontSize: 14, color: 'rgba(200,144,58,0.7)', fontStyle: 'italic', marginBottom: 16 }}>
            🔊 {word.pronunciation}
          </div>
        )}
        <div style={{ position: 'absolute', bottom: 16, right: 16 }}>
          <div onClick={e => e.stopPropagation()}>
            <AudioButton text={word.shelqatian} />
          </div>
        </div>
        <div style={{ fontSize: 11, color: flipped ? 'rgba(164,220,180,0.5)' : 'rgba(200,144,58,0.5)', letterSpacing: '0.1em', marginTop: 'auto' }}>TAP CARD TO FLIP</div>
      </div>

      {/* Nav buttons */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button onClick={prev} style={navBtn}>← Previous</button>
        <button onClick={next} style={{ ...navBtn, background: 'linear-gradient(135deg, #4cb085, #a4dcb4)', color: '#0a0a0f', fontWeight: 700, border: 'none' }}>Next →</button>
      </div>
    </div>
  );
}

const navBtn = { background: 'rgba(100,200,150,0.08)', border: '1px solid rgba(100,200,150,0.3)', borderRadius: 12, padding: '12px 24px', color: '#a4dcb4', fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s', flex: 1, maxWidth: 200 };
