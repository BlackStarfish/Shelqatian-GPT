import { useState, useRef } from 'react';

export default function AudioButton({ text, size = 'normal' }) {
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const audioRef = useRef(null);
  const cacheRef = useRef(null);

  const play = async () => {
    if (loading || playing || unavailable) return;

    // If we already have the audio cached, replay it
    if (cacheRef.current) {
      audioRef.current = new Audio(cacheRef.current);
      audioRef.current.onended = () => setPlaying(false);
      setPlaying(true);
      audioRef.current.play();
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (response.status === 503) {
        setUnavailable(true);
        return;
      }

      if (!response.ok) {
        throw new Error('TTS failed');
      }

      const data = await response.json();
      const dataUrl = `data:${data.mimeType};base64,${data.audio}`;
      cacheRef.current = dataUrl;

      audioRef.current = new Audio(dataUrl);
      audioRef.current.onended = () => setPlaying(false);
      setPlaying(true);
      audioRef.current.play();
    } catch (e) {
      console.error('Audio error:', e);
    } finally {
      setLoading(false);
    }
  };

  if (unavailable) return null;

  const dim = size === 'small' ? 28 : size === 'large' ? 44 : 36;

  return (
    <button
      onClick={play}
      disabled={loading}
      title="Play pronunciation"
      style={{
        width: dim,
        height: dim,
        borderRadius: '50%',
        background: playing ? 'rgba(100,200,150,0.2)' : 'rgba(255,180,50,0.12)',
        border: `1px solid ${playing ? 'rgba(100,200,150,0.5)' : 'rgba(255,180,50,0.35)'}`,
        color: playing ? '#90d4a0' : '#d4a84a',
        cursor: loading ? 'wait' : 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size === 'small' ? 12 : 14,
        transition: 'all 0.2s',
        flexShrink: 0,
        padding: 0,
      }}
    >
      {loading ? '⋯' : playing ? '🔉' : '🔊'}
    </button>
  );
}
