import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { assetUrl } from '../lib/assets';
import { AudioButton } from './UI';

const staticDictCache = new Map<string, Promise<Record<string, string[]>>>();

function loadStaticLetterDict(letter: string): Promise<Record<string, string[]>> {
  let pending = staticDictCache.get(letter);
  if (!pending) {
    pending = fetch(assetUrl(`/pronunciation/${letter}.json`))
      .then((res) => (res.ok ? (res.json() as Promise<Record<string, string[]>>) : {}))
      .catch(() => ({}));
    staticDictCache.set(letter, pending);
  }
  return pending;
}

async function lookupStaticPhonetics(word: string): Promise<string[]> {
  const clean = word.trim().toLowerCase().replace(/[^a-z'-]/g, '');
  const letter = clean[0];
  if (!clean || !letter || !/^[a-z]$/.test(letter)) return [];
  const dict = await loadStaticLetterDict(letter);
  const entry = dict[clean];
  return Array.isArray(entry) ? entry.slice(0, 2) : [];
}

export function WordPronunciation({ word }: { word: string }) {
  const [phonetics, setPhonetics] = useState<string[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setPhonetics(null);
    void lookupStaticPhonetics(word)
      .then(async (found) => {
        if (controller.signal.aborted) return;
        if (found.length > 0) {
          setPhonetics(found);
          return;
        }
        try {
          const res = await api<{ phonetics: string[] }>(
            '/pronunciation?text=' + encodeURIComponent(word),
            undefined,
            controller.signal,
          );
          if (!controller.signal.aborted) setPhonetics(res.phonetics || []);
        } catch {
          if (!controller.signal.aborted) setPhonetics([]);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setPhonetics([]);
      });
    return () => controller.abort();
  }, [word]);

  return (
    <div className="word-pronunciation">
      <p className="word-phonetic" aria-label="单词音标">
        {phonetics === null ? '…' : phonetics.length ? phonetics.join(' · ') : '美式发音'}
      </p>
      <AudioButton text={word} label="单词发音" />
    </div>
  );
}
