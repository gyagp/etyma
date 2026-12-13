import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Brain, GitBranch } from 'lucide-react';
import { ReviewDeck } from './components/ReviewDeck';
import { WordRoots } from './components/WordRoots';
import {
  createReviewWord,
  dueReviewWords,
  gradeReviewWord,
  loadReviewWords,
  saveReviewWords,
  type ReviewWord,
} from './lib/review';
import { routeHref, useRoute } from './lib/route';
import type { EtymologyFamily, EtymologyWord } from './lib/word-roots';

export default function App() {
  const { route, go } = useRoute();
  const [reviewWords, setReviewWords] = useState<ReviewWord[]>(() => loadReviewWords());

  useEffect(() => {
    saveReviewWords(reviewWords);
  }, [reviewWords]);

  useEffect(() => {
    document.title =
      route.page === 'review'
        ? '复习本 · Etyma'
        : route.page === 'detail'
          ? `${route.slug} · Etyma`
          : 'Etyma · 寻根溯源词源图鉴';
  }, [route]);

  const savedWordIds = useMemo(
    () => new Set(reviewWords.map((w) => w.id.toLowerCase())),
    [reviewWords],
  );
  const dueCount = dueReviewWords(reviewWords).length;

  const follow = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    go(href);
  };

  const handleSaveWord = (family: EtymologyFamily, item: EtymologyWord) => {
    const id = item.word.toLowerCase();
    setReviewWords((prev) => {
      if (prev.some((w) => w.id === id)) return prev;
      return [
        createReviewWord({
          word: item.word,
          meaning: item.meaning,
          literal: item.literal,
          root: family.root,
          slug: family.slug,
          example: item.example,
          exampleZh: item.exampleZh,
          imageUrl: item.imageUrl,
          artId: item.artId,
        }),
        ...prev,
      ];
    });
  };

  return (
    <div className="etyma-shell">
      <header className="etyma-header">
        <div className="etyma-header-inner">
          <a href={routeHref('/')} className="etyma-brand" onClick={(e) => follow(e, '/')}>
            <span className="etyma-brand-mark">
              <GitBranch size={18} />
            </span>
            <span>
              etyma<span className="etyma-brand-dot">.</span>
            </span>
            <small>Visual Etymology Atlas</small>
          </a>
          <nav className="etyma-nav" aria-label="主导航">
            <a
              href={routeHref('/')}
              className={route.page === 'catalog' || route.page === 'detail' ? 'active' : ''}
              onClick={(e) => follow(e, '/')}
            >
              <GitBranch size={16} />
              <span>寻根溯源</span>
            </a>
            <a
              href={routeHref('/review')}
              className={route.page === 'review' ? 'active' : ''}
              onClick={(e) => follow(e, '/review')}
            >
              <Brain size={16} />
              <span>复习本</span>
              {dueCount > 0 && <b className="nav-badge">{dueCount}</b>}
            </a>
          </nav>
        </div>
      </header>

      <main className="etyma-main" id="main">
        {route.page === 'review' ? (
          <ReviewDeck
            words={reviewWords}
            onGrade={(id, grade) =>
              setReviewWords((prev) =>
                prev.map((w) => (w.id === id ? gradeReviewWord(w, grade) : w)),
              )
            }
            onRemove={(id) => setReviewWords((prev) => prev.filter((w) => w.id !== id))}
            onOpenFamily={(slug) => go(`/roots/${slug}`)}
            onBack={() => go('/')}
          />
        ) : route.page === 'not-found' ? (
          <div className="word-roots">
            <div className="page-heading">
              <h1>页面未找到</h1>
              <p>这个地址没有对应的词源页面。</p>
            </div>
            <button type="button" className="button primary" onClick={() => go('/')}>
              返回 Etyma 首页
            </button>
          </div>
        ) : (
          <WordRoots
            slug={route.slug}
            savedWordIds={savedWordIds}
            onSaveWord={handleSaveWord}
            go={go}
          />
        )}
      </main>

      <footer className="etyma-footer">
        <p>Etyma · Trace words back to their shared roots with visual stories.</p>
      </footer>
    </div>
  );
}
