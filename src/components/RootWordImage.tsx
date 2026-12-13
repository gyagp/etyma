import { useEffect, useState } from 'react';
import { Image as ImageIcon, RefreshCw } from 'lucide-react';
import { api, apiImage } from '../lib/api';
import { assetUrl } from '../lib/assets';
import type { EtymologyWord } from '../lib/word-roots';
import { Spinner } from './UI';

export function RootWordImage({
  slug,
  item,
  autoGenerate = true,
  eager = false,
  onArtReady,
}: {
  slug: string;
  item: EtymologyWord;
  autoGenerate?: boolean;
  eager?: boolean;
  onArtReady?: (word: string, artId: string) => void;
}) {
  const [artId, setArtId] = useState(item.artId || '');
  const [blobUrl, setBlobUrl] = useState('');
  const [generating, setGenerating] = useState(false);
  const [failed, setFailed] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    setArtId(item.artId || '');
  }, [item.artId, item.word, slug]);

  useEffect(() => {
    if (item.imageUrl || artId || !autoGenerate) return;
    const controller = new AbortController();
    setGenerating(true);
    setFailed('');
    void api<{ artId: string; cached: boolean }>(
      '/word-roots/art',
      { slug, word: item.word },
      controller.signal,
    )
      .then((res) => {
        if (controller.signal.aborted) return;
        setArtId(res.artId);
        onArtReady?.(item.word, res.artId);
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setFailed(error instanceof Error ? error.message : '插图生成未完成');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setGenerating(false);
      });
    return () => controller.abort();
  }, [slug, item.word, item.imageUrl, artId, autoGenerate, retry]);

  useEffect(() => {
    if (item.imageUrl || !artId) {
      setBlobUrl('');
      return;
    }
    const controller = new AbortController();
    let objectUrl = '';
    setFailed('');
    void apiImage(`/word-roots/art/${artId}`, controller.signal)
      .then((blob) => {
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(blob);
        setBlobUrl(objectUrl);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed('插图载入失败');
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [item.imageUrl, artId, retry]);

  if (item.imageUrl) {
    return (
      <div className="root-art-frame">
        <img
          src={assetUrl(item.imageUrl)}
          alt={`${item.word}：${item.literal}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    );
  }

  if (blobUrl) {
    return (
      <div className="root-art-frame">
        <img
          src={blobUrl}
          alt={`${item.word}：${item.literal}`}
          onError={() => {
            setBlobUrl('');
            setFailed('插图载入失败');
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="root-art-frame root-art-placeholder"
      role="img"
      aria-label={`${item.word} 词源插图`}
    >
      {generating ? (
        <div className="root-art-status">
          <Spinner />
          <span>正在绘制词源插图…</span>
        </div>
      ) : failed ? (
        <div className="root-art-status">
          <ImageIcon size={22} />
          <span>{failed}</span>
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setFailed('');
              setRetry((n) => n + 1);
            }}
          >
            <RefreshCw size={14} /> 重试配图
          </button>
        </div>
      ) : (
        <div className="root-art-status">
          <ImageIcon size={22} />
          <span>等待加载插图…</span>
        </div>
      )}
    </div>
  );
}
