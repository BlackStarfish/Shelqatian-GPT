import { useState, useRef, useEffect } from 'react';
import AudioButton from '../components/AudioButton.jsx';

const SUGGESTIONS = [
  'Hotashia, qiz la?',
  'Tal vibe ata',
  'Versa mat ex stable',
  'Tal greet Shelqatian',
  'Tel ex vivi',
  'Qiz cel ex at tel bace?',
];

export default function ReverseMode() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [results, loading]);

  const translate = async (text) => {
    if (!text.trim()) return;
    setLoading(true);
    const userText = text.trim();
    setInput('');
    try {
      const response = await fetch('/api/reverse', {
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

  return (
    <div>
      {results.length === 0 && !loading && (
        <div style={{ background: 'rgba(150,100,255,0.06)', border: '1px solid rgba(150,100,255,0.2)', borderRadius: 16, padding: '24px 28px', marginBottom: 24 }}>
          <p style={{ margin: '0 0 10px', fontSize: 16, color: '#f0e8d8', lineHeight: 1.6 }}>
            Type a Shelqatian phrase and I'll translate it into English — with a word-by-word breakdown.
          </p>
          <p style={{ margin: 0, fontSize: 14, color: 'rgba(240,232,216,0.6)', fontStyle: 'italic', lineHeight: 1.6 }}>
            Try a phrase from the textbook or test your own writing.
          </p>
        </div>
      )}

      {results.length === 0 && (
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(180,140,255,0.7)', textTransform: 'uppercase', marginBottom: 12 }}>Try a Shelqatian phrase →</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => translate(s)} style={{ background: 'rgba(150,100,255,0.08)', border: '1px solid rgba(150,100,255,0.25)', borderRadius: 20, padding: '6px 14px', color: '#c4a4ff', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', fontStyle: 'italic' }}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
        {results.map((r, idx) => (
          <div key={idx} style={{ background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(150,100,255,0.15)', borderRadius: 16, overflow: 'hidden', animation: 'fadeUp 0.4s ease' }}>
            <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ fontSize: 14, color: '#c4a4ff', fontWeight: 600, fontStyle: 'italic', flex: 1 }}>"{r.input}"</div>
              <AudioButton text={r.input} size="small" />
            </div>
            {r.error ? (
              <div style={{ padding: 20 }}>
                <div style={{ color: '#ff6b6b', fontSize: 14, marginBottom: 6 }}>Translation error — please try again.</div>
                {r.errorMsg && <div style={{ color: 'rgba(255,107,107,0.5)', fontSize: 11, fontFamily: 'monospace' }}>{r.errorMsg}</div>}
              </div>
            ) : (
              <div style={{ padding: '20px 20px 16px' }}>
                <div style={{ fontSize: 'clamp(1.2rem, 3vw, 1.6rem)', fontWeight: 700, color: '#e8d8ff', letterSpacing: '0.02em', marginBottom: 12, lineHeight: 1.4 }}>{r.english}</div>
                {r.literal && (
                  <div style={{ fontSize: 13, color: 'rgba(196,164,255,0.7)', marginBottom: 16, fontStyle: 'italic' }}>
                    <span style={{ fontWeight: 600 }}>Literal:</span> {r.literal}
                  </div>
                )}
                {r.breakdown?.length > 0 && (
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 10, letterSpacing: '0.25em', color: 'rgba(180,140,255,0.5)', textTransform: 'uppercase', marginBottom: 10 }}>Word Breakdown</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {r.breakdown.map((b, bi) => (
                        <div key={bi} style={{ background: 'rgba(150,100,255,0.07)', border: '1px solid rgba(150,100,255,0.15)', borderRadius: 10, padding: '8px 12px', fontSize: 12, minWidth: 80 }}>
                          <div style={{ color: '#c4a4ff', fontWeight: 600, marginBottom: 2 }}>{b.word}</div>
                          <div style={{ color: 'rgba(240,232,216,0.6)' }}>{b.meaning}</div>
                          {b.note && <div style={{ color: 'rgba(180,140,255,0.6)', marginTop: 2, fontStyle: 'italic', fontSize: 11 }}>{b.note}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {r.tip && (
                  <div style={{ background: 'rgba(150,100,255,0.05)', borderLeft: '3px solid rgba(180,140,255,0.4)', padding: '10px 14px', borderRadius: '0 8px 8px 0', fontSize: 13, color: 'rgba(240,232,216,0.65)', lineHeight: 1.5, fontStyle: 'italic' }}>💡 {r.tip}</div>
                )}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div style={{ background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(150,100,255,0.15)', borderRadius: 16, padding: '24px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', gap: 5 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#c4a4ff', animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
              ))}
            </div>
            <span style={{ color: 'rgba(180,140,255,0.7)', fontSize: 14, fontStyle: 'italic' }}>Translating to English…</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{ position: 'sticky', bottom: 16, background: 'rgba(10,10,20,0.95)', backdropFilter: 'blur(12px)', border: '1px solid rgba(150,100,255,0.25)', borderRadius: 16, padding: '4px 4px 4px 16px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); translate(input); } }}
          placeholder="Type a phrase in Shelqatian…"
          disabled={loading}
          style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#f0e8d8', fontSize: 15, fontFamily: 'inherit', fontStyle: 'italic', padding: '12px 0', caretColor: '#c4a4ff' }}
        />
        <button onClick={() => translate(input)} disabled={loading || !input.trim()} style={{ border: 'none', borderRadius: 12, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18, color: '#0a0a0f', fontWeight: 700, transition: 'all 0.2s', flexShrink: 0, background: input.trim() && !loading ? 'linear-gradient(135deg, #8c5cdc, #c4a4ff)' : 'rgba(150,100,255,0.1)' }}>→</button>
      </div>

      <div style={{ textAlign: 'center', fontSize: 11, color: 'rgba(180,140,255,0.35)', marginTop: 12, letterSpacing: '0.1em' }}>SHELQATIAN → ENGLISH · TAP 🔊 TO HEAR PRONUNCIATION</div>
    </div>
  );
}
