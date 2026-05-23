import { useState, useEffect } from 'react';

export default function QuizMode() {
  const [started, setStarted] = useState(false);
  const [difficulty, setDifficulty] = useState('beginner');
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
  const [recentPrompts, setRecentPrompts] = useState([]);
  const [error, setError] = useState(null);

  const fetchQuestion = async () => {
    setLoading(true);
    setSelected(null);
    setShowResult(false);
    setError(null);
    try {
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ difficulty, previousQuestions: recentPrompts }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || `HTTP ${response.status}`);
      setQuestion(data);
      setRecentPrompts(p => [...p.slice(-4), data.question]);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (started && !question && !loading) fetchQuestion();
  }, [started]);

  const handleAnswer = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowResult(true);
    const correct = idx === question.correctIndex;
    setStats(s => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
      streak: correct ? s.streak + 1 : 0,
      bestStreak: correct ? Math.max(s.bestStreak, s.streak + 1) : s.bestStreak,
    }));
  };

  const reset = () => {
    setStarted(false);
    setQuestion(null);
    setStats({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
    setRecentPrompts([]);
  };

  // Start screen
  if (!started) {
    return (
      <div>
        <div style={{ background: 'rgba(255,120,120,0.06)', border: '1px solid rgba(255,120,120,0.2)', borderRadius: 16, padding: '24px 28px', marginBottom: 28 }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🎯</div>
          <h2 style={{ margin: '0 0 8px', fontSize: 22, color: '#f0e8d8', fontWeight: 700 }}>Quiz Me!</h2>
          <p style={{ margin: '0 0 8px', fontSize: 15, color: 'rgba(240,232,216,0.7)', lineHeight: 1.6 }}>
            AI-generated questions test your Shelqatian knowledge. Build a streak, climb the difficulty levels, and become fluent.
          </p>
          <p style={{ margin: 0, fontSize: 13, color: 'rgba(240,232,216,0.45)', lineHeight: 1.5, fontStyle: 'italic' }}>
            Pro tip: This is perfect for your sorority workshop closing activity — quiz each other in breakout rooms!
          </p>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,120,120,0.7)', textTransform: 'uppercase', marginBottom: 12 }}>Choose Difficulty</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { id: 'beginner', label: '🌱 Beginner', desc: 'Greetings, basic words' },
              { id: 'intermediate', label: '🌿 Intermediate', desc: 'Compound words, grammar' },
              { id: 'advanced', label: '🌳 Advanced', desc: 'Complex sentences' },
            ].map(d => (
              <button
                key={d.id}
                onClick={() => setDifficulty(d.id)}
                style={{
                  flex: '1 1 140px',
                  background: difficulty === d.id ? 'rgba(255,120,120,0.18)' : 'rgba(255,120,120,0.06)',
                  border: `1px solid ${difficulty === d.id ? 'rgba(255,120,120,0.5)' : 'rgba(255,120,120,0.2)'}`,
                  borderRadius: 12,
                  padding: '14px 16px',
                  color: '#ffb4b4',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, color: '#f0e8d8' }}>{d.label}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,180,180,0.7)' }}>{d.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => setStarted(true)} style={{
          width: '100%',
          background: 'linear-gradient(135deg, #ff7878, #ffb4b4)',
          border: 'none',
          borderRadius: 14,
          padding: '16px',
          color: '#0a0a0f',
          fontSize: 16,
          fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'inherit',
          letterSpacing: '0.05em',
          boxShadow: '0 8px 24px rgba(255,120,120,0.3)',
        }}>
          Start Quiz →
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Stats bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, background: 'rgba(15,15,30,0.6)', borderRadius: 12, padding: '12px 16px', border: '1px solid rgba(255,120,120,0.15)' }}>
        <div style={{ display: 'flex', gap: 20 }}>
          <Stat label="Score" value={`${stats.correct}/${stats.total}`} />
          <Stat label="Streak" value={`🔥 ${stats.streak}`} />
          <Stat label="Best" value={`⭐ ${stats.bestStreak}`} />
        </div>
        <button onClick={reset} style={{ background: 'transparent', border: '1px solid rgba(255,120,120,0.3)', borderRadius: 8, padding: '6px 12px', color: '#ffb4b4', fontSize: 11, cursor: 'pointer', fontFamily: 'inherit' }}>End</button>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(255,120,120,0.15)', borderRadius: 16, padding: '60px 20px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', gap: 6, marginBottom: 16 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff7878', animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
            ))}
          </div>
          <div style={{ color: 'rgba(255,180,180,0.7)', fontSize: 14, fontStyle: 'italic' }}>Generating your next question…</div>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div style={{ background: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.3)', borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ color: '#ff8080', fontSize: 14, marginBottom: 8 }}>Couldn't load question.</div>
          <div style={{ color: 'rgba(255,107,107,0.5)', fontSize: 11, fontFamily: 'monospace', marginBottom: 12 }}>{error}</div>
          <button onClick={fetchQuestion} style={{ background: 'rgba(255,107,107,0.15)', border: '1px solid rgba(255,107,107,0.3)', borderRadius: 8, padding: '6px 14px', color: '#ff8080', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}>Try Again</button>
        </div>
      )}

      {/* Question */}
      {question && !loading && (
        <div style={{ animation: 'fadeUp 0.4s ease' }}>
          <div style={{ background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(255,120,120,0.2)', borderRadius: 16, padding: '24px 24px 28px', marginBottom: 16 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(255,180,180,0.5)', textTransform: 'uppercase', marginBottom: 14 }}>
              {question.type?.replace(/_/g, ' ') || 'Question'}
            </div>
            <div style={{ fontSize: 'clamp(1.1rem, 2.6vw, 1.4rem)', fontWeight: 600, color: '#f0e8d8', lineHeight: 1.5 }}>
              {question.question}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
            {question.options.map((opt, idx) => {
              const isSelected = selected === idx;
              const isCorrect = idx === question.correctIndex;
              let bg = 'rgba(255,120,120,0.06)';
              let border = 'rgba(255,120,120,0.2)';
              let color = '#f0e8d8';

              if (showResult) {
                if (isCorrect) { bg = 'rgba(100,200,150,0.15)'; border = 'rgba(100,200,150,0.5)'; color = '#a4dcb4'; }
                else if (isSelected) { bg = 'rgba(255,100,100,0.15)'; border = 'rgba(255,100,100,0.5)'; color = '#ffa4a4'; }
                else { bg = 'rgba(255,120,120,0.03)'; }
              } else if (isSelected) {
                bg = 'rgba(255,120,120,0.18)';
                border = 'rgba(255,120,120,0.5)';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={showResult}
                  style={{
                    background: bg,
                    border: `1px solid ${border}`,
                    borderRadius: 12,
                    padding: '16px 20px',
                    color,
                    fontSize: 15,
                    cursor: showResult ? 'default' : 'pointer',
                    fontFamily: 'inherit',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  <span style={{ flex: 1 }}>{opt}</span>
                  {showResult && isCorrect && <span>✓</span>}
                  {showResult && isSelected && !isCorrect && <span>✗</span>}
                </button>
              );
            })}
          </div>

          {showResult && (
            <div style={{ animation: 'fadeUp 0.3s ease' }}>
              <div style={{
                background: selected === question.correctIndex ? 'rgba(100,200,150,0.1)' : 'rgba(255,180,50,0.08)',
                border: `1px solid ${selected === question.correctIndex ? 'rgba(100,200,150,0.3)' : 'rgba(255,180,50,0.3)'}`,
                borderRadius: 12,
                padding: '16px 18px',
                marginBottom: 16,
              }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: selected === question.correctIndex ? '#a4dcb4' : '#f5d78a', marginBottom: 8, letterSpacing: '0.05em' }}>
                  {selected === question.correctIndex ? '✓ Correct! ' + (stats.streak > 2 ? `Streak: ${stats.streak} 🔥` : '') : '💡 Not quite — here\'s why:'}
                </div>
                <div style={{ fontSize: 14, color: 'rgba(240,232,216,0.75)', lineHeight: 1.5 }}>{question.explanation}</div>
              </div>
              <button onClick={fetchQuestion} style={{
                width: '100%',
                background: 'linear-gradient(135deg, #ff7878, #ffb4b4)',
                border: 'none',
                borderRadius: 14,
                padding: '14px',
                color: '#0a0a0f',
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: '0.05em',
              }}>
                Next Question →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 9, letterSpacing: '0.2em', color: 'rgba(255,180,180,0.5)', textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: '#f0e8d8' }}>{value}</div>
    </div>
  );
}
