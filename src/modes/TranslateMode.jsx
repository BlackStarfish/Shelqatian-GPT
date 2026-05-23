import { useState, useRef, useEffect } from 'react';
import AudioButton from '../components/AudioButton.jsx';

const SUGGESTIONS = [
  'I love my family',
  'Hello, how are you?',
  'I speak Shelqatian',
  'Everything is beautiful',
  'I don\'t know',
  'Where is the house?',
];

export default function TranslateMode() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [results, loading]);

  const translate = async (text) => {
    if (!text.trim()) return;
    setLoading(true);
    const userText = text.trim();
    setInput('');
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: userText }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || `HTTP ${response.status}`);
      setResults((prev) => [...prev, { input: userText, ...data }]);
    } catch (e) {
      setResults((prev) => [...prev, { input: userText, error: true, errorMsg: e.message }]);
    }
    setLoading(false);
    inputRef.current?.focus();
  };

  const copyPhrase = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div>
      {results.length === 0 && !loading && (
        <div style={card('amber-soft')}>
          <p style={{ margin: '0 0 10px', fontSize: 16, color: '#f0e8d8', lineHeight: 1.6 }}>
            Hotashia! Type any English phrase and I'll translate it into Shelqatian — and show you exactly how it works.
          </p>
          <p style={{ margin: 0, fontSize: 14, color: 'rgba(240,232,216,0.6)', fontStyle: 'italic', lineHeight: 1.6 }}>
            Try the suggestions below or type your own phrase.
          </p>
        </div>
      )}

      {results.length === 0 && (
        <div style={{ marginBottom: 28 }}>
          <div style={sectionLabel}>Try a phrase →</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => translate(s)} style={pill}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
        {results.map((r, idx) => (
          <div key={idx} style={resultCard}>
            <div style={inputEcho}>"{r.input}"</div>
            {r.error ? (
              <div style={{ padding: 20 }}>
                <div style={{ color: '#ff6b6b', fontSize: 14, marginBottom: 6 }}>Translation error — please try again.</div>
                {r.errorMsg && <div style={errMsg}>{r.errorMsg}</div>}
              </div>
            ) : (
              <div style={{ padding: '20px 20px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 6 }}>
                  <div style={mainText}>{r.shelqatian}</div>
                  <AudioButton text={r.shelqatian} />
                </div>
                {r.pronunciation && (
                  <div style={pronText}>🔊 {r.pronunciation}</div>
                )}
                {r.breakdown?.length > 0 && (
                  <div style={{ marginBottom: 14 }}>
                    <div style={miniLabel}>Word Breakdown</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {r.breakdown.map((b, bi) => (
                        <div key={bi} style={chip}>
                          <div style={{ color: '#f5d78a', fontWeight: 600, marginBottom: 2 }}>{b.word}</div>
                          <div style={{ color: 'rgba(240,232,216,0.6)' }}>{b.meaning}</div>
                          {b.note && <div style={chipNote}>{b.note}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {r.tip && <div style={tipBox}>💡 {r.tip}</div>}
                <button
                  onClick={() => copyPhrase(r.shelqatian, idx)}
                  style={{
                    ...copyBtn,
                    background: copied === idx ? 'rgba(100,200,100,0.15)' : 'rgba(255,180,50,0.1)',
                    borderColor: copied === idx ? 'rgba(100,200,100,0.4)' : 'rgba(255,180,50,0.3)',
                    color: copied === idx ? '#90d490' : '#d4a84a',
                  }}
                >
                  {copied === idx ? '✓ Copied!' : '📋 Copy for Mentimeter'}
                </button>
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div style={{ ...resultCard, padding: '24px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', gap: 5 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#c8903a', animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
              ))}
            </div>
            <span style={{ color: 'rgba(200,144,58,0.7)', fontSize: 14, fontStyle: 'italic' }}>Translating into Shelqatian…</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={inputBar}>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); translate(input); } }}
          placeholder="Type a phrase in English…"
          disabled={loading}
          style={inputField}
        />
        <button onClick={() => translate(input)} disabled={loading || !input.trim()} style={{ ...sendBtn, background: input.trim() && !loading ? 'linear-gradient(135deg, #c8903a, #f5d78a)' : 'rgba(255,180,50,0.1)' }}>→</button>
      </div>

      <div style={footerHint}>PRESS ENTER OR TAP → · TAP 🔊 TO HEAR · COPY PHRASE FOR MENTIMETER</div>
    </div>
  );
}

// Shared styles
const card = (style) => ({
  background: 'rgba(255,180,50,0.06)',
  border: '1px solid rgba(255,180,50,0.2)',
  borderRadius: 16,
  padding: '24px 28px',
  marginBottom: 24,
});

const sectionLabel = { fontSize: 11, letterSpacing: '0.2em', color: 'rgba(200,144,58,0.7)', textTransform: 'uppercase', marginBottom: 12 };
const pill = { background: 'rgba(255,180,50,0.08)', border: '1px solid rgba(255,180,50,0.25)', borderRadius: 20, padding: '6px 14px', color: '#d4a84a', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' };
const resultCard = { background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(255,180,50,0.15)', borderRadius: 16, overflow: 'hidden', animation: 'fadeUp 0.4s ease' };
const inputEcho = { padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: 13, color: 'rgba(240,232,216,0.45)', fontStyle: 'italic' };
const errMsg = { color: 'rgba(255,107,107,0.5)', fontSize: 11, fontFamily: 'monospace' };
const mainText = { fontSize: 'clamp(1.2rem, 3vw, 1.6rem)', fontWeight: 700, color: '#f5d78a', letterSpacing: '0.02em', lineHeight: 1.4, flex: 1 };
const pronText = { fontSize: 13, color: 'rgba(200,144,58,0.8)', marginBottom: 16, fontStyle: 'italic' };
const miniLabel = { fontSize: 10, letterSpacing: '0.25em', color: 'rgba(200,144,58,0.5)', textTransform: 'uppercase', marginBottom: 10 };
const chip = { background: 'rgba(255,180,50,0.07)', border: '1px solid rgba(255,180,50,0.15)', borderRadius: 10, padding: '8px 12px', fontSize: 12, minWidth: 80 };
const chipNote = { color: 'rgba(200,144,58,0.6)', marginTop: 2, fontStyle: 'italic', fontSize: 11 };
const tipBox = { background: 'rgba(255,180,50,0.05)', borderLeft: '3px solid rgba(200,144,58,0.4)', padding: '10px 14px', borderRadius: '0 8px 8px 0', fontSize: 13, color: 'rgba(240,232,216,0.65)', lineHeight: 1.5, marginBottom: 14, fontStyle: 'italic' };
const copyBtn = { borderRadius: 8, padding: '7px 16px', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.05em', transition: 'all 0.2s', border: '1px solid' };
const inputBar = { position: 'sticky', bottom: 16, background: 'rgba(10,10,20,0.95)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,180,50,0.25)', borderRadius: 16, padding: '4px 4px 4px 16px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 8px 32px rgba(0,0,0,0.5)' };
const inputField = { flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#f0e8d8', fontSize: 15, fontFamily: 'inherit', padding: '12px 0', caretColor: '#c8903a' };
const sendBtn = { border: 'none', borderRadius: 12, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18, color: '#0a0a0f', fontWeight: 700, transition: 'all 0.2s', flexShrink: 0 };
const footerHint = { textAlign: 'center', fontSize: 11, color: 'rgba(200,144,58,0.35)', marginTop: 12, letterSpacing: '0.1em' };
