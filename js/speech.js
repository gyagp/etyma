const letterDictCache = new Map();

function loadLetterDict(letter) {
  let pending = letterDictCache.get(letter);
  if (!pending) {
    pending = fetch(`./pronunciation/${letter}.json`)
      .then((res) => (res.ok ? res.json() : {}))
      .catch(() => ({}));
    letterDictCache.set(letter, pending);
  }
  return pending;
}

export async function lookupPhonetics(word) {
  const clean = String(word || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z'-]/g, '');
  const letter = clean[0];
  if (!clean || !letter || !/^[a-z]$/.test(letter)) return [];
  const dict = await loadLetterDict(letter);
  const entry = dict[clean];
  return Array.isArray(entry) ? entry.slice(0, 2) : [];
}

export function speakText(text, buttonEl) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.94;
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find(
      (v) => v.lang === 'en-US' && /natural|neural|google|aria|jenny|samantha/i.test(v.name),
    ) ||
    voices.find((v) => v.lang.startsWith('en-US')) ||
    voices.find((v) => v.lang.startsWith('en'));
  if (preferred) utterance.voice = preferred;

  const setSpeaking = (active) => {
    if (buttonEl) buttonEl.classList.toggle('is-speaking', active);
  };
  utterance.onstart = () => setSpeaking(true);
  utterance.onend = () => setSpeaking(false);
  utterance.onerror = () => setSpeaking(false);
  setSpeaking(true);
  window.speechSynthesis.speak(utterance);
}
