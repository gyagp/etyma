import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { AudioButton } from './UI';

export function WordPronunciation({ word }: { word: string }) {
  const [phonetics, setPhonetics] = useState<string[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setPhonetics(null);
    void api<{ phonetics: string[] }>(
      '/pronunciation?text=' + encodeURIComponent(word),
      undefined,
      controller.signal,
    )
      .then((res) => {
        if (!controller.signal.aborted) setPhonetics(res.phonetics || []);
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
