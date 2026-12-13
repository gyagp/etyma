import { useState } from 'react';
import { LoaderCircle, Volume2 } from 'lucide-react';

export function Spinner() {
  return <LoaderCircle size={17} className="spin" aria-hidden="true" />;
}

export function AudioButton({ text, label = '朗读' }: { text: string; label?: string }) {
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.94;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang === 'en-US' && /natural|neural|google|aria|jenny|samantha/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en-US')) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (preferred) utterance.voice = preferred;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      className={`audio-button ${speaking ? 'is-speaking' : ''}`}
      onClick={speak}
      aria-label={label}
      title={label}
    >
      <Volume2 size={15} />
      <span>{label}</span>
    </button>
  );
}
