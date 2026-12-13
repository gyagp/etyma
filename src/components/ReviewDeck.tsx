import { useState } from 'react';
import { ArrowLeft, Brain, CheckCircle2, Eye, Trash2 } from 'lucide-react';
import { dueReviewWords, type ReviewWord } from '../lib/review';
import { assetUrl } from '../lib/assets';
import { AudioButton } from './UI';
import { WordPronunciation } from './WordPronunciation';

const grades = [
  { grade: 1 as const, label: '还没记住', hint: '稍后重来' },
  { grade: 2 as const, label: '有点模糊', hint: '缩短间隔' },
  { grade: 3 as const, label: '顺利想起', hint: '按计划巩固' },
  { grade: 4 as const, label: '非常熟悉', hint: '拉长间隔' },
];

export function ReviewDeck({
  words,
  onGrade,
  onRemove,
  onOpenFamily,
  onBack,
}: {
  words: ReviewWord[];
  onGrade: (id: string, grade: 1 | 2 | 3 | 4) => void;
  onRemove: (id: string) => void;
  onOpenFamily: (slug: string) => void;
  onBack: () => void;
}) {
  const [revealed, setRevealed] = useState(false);
  const due = dueReviewWords(words);
  const current = due[0] || null;

  return (
    <div className="word-roots review-page">
      <div className="root-detail-nav">
        <button type="button" className="text-button back-link" onClick={onBack}>
          <ArrowLeft size={16} /> 返回词源图鉴
        </button>
        <span className="small muted">
          已收藏 {words.length} 词 · 当前到期 {due.length} 词（本地 FSRS 间隔复习）
        </span>
      </div>

      <div className="page-heading">
        <p className="eyebrow">SPACED REPETITION BY ROOT IMAGE</p>
        <h1>词源复习本</h1>
        <p>看词想画面，用词根意象把记住的词连成牢固的记忆网络。</p>
      </div>

      {words.length === 0 ? (
        <div className="roots-empty">
          <Brain size={30} />
          <h2>复习本还是空的</h2>
          <p>逛逛词源图谱，点击任意单词卡片上的「加入复习」即可在这里按 FSRS 科学节奏回顾。</p>
          <button type="button" className="button primary" onClick={onBack}>
            去探索词源家族
          </button>
        </div>
      ) : current ? (
        <section className="review-card">
          <div className="review-card-top">
            <span className="root-word-branch">词根：{current.root}</span>
            <button
              type="button"
              className="text-button"
              onClick={() => onOpenFamily(current.slug)}
            >
              查看所属词族 →
            </button>
          </div>
          <h2>{current.word}</h2>
          <WordPronunciation word={current.word} />

          {!revealed ? (
            <div className="review-prompt-box">
              <p>先在脑海里回想：它和词根「{current.root}」之间的画面是什么？</p>
              <button type="button" className="button primary" onClick={() => setRevealed(true)}>
                <Eye size={16} /> 翻开词源与插图
              </button>
            </div>
          ) : (
            <div className="review-answer">
              {current.imageUrl && (
                <div className="review-answer-art">
                  <img src={assetUrl(current.imageUrl)} alt={current.word} />
                </div>
              )}
              <div className="review-answer-copy">
                <p className="root-word-meaning">{current.meaning}</p>
                <div className="root-literal-box">
                  <span>字面拆解</span>
                  <strong>{current.literal}</strong>
                </div>
                <div className="root-word-example">
                  <div>
                    <p>{current.example}</p>
                    <small>{current.exampleZh}</small>
                  </div>
                  <AudioButton text={current.example} label="朗读例句" />
                </div>
              </div>
              <div className="review-grades">
                {grades.map((g) => (
                  <button
                    key={g.grade}
                    type="button"
                    className={`review-grade-btn grade-${g.grade}`}
                    onClick={() => {
                      onGrade(current.id, g.grade);
                      setRevealed(false);
                    }}
                  >
                    <strong>{g.label}</strong>
                    <span>{g.hint}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        <div className="roots-empty">
          <CheckCircle2 size={32} />
          <h2>本轮到期词已全部复习完！</h2>
          <p>所有收藏的词源卡片都已安排好下一次最佳复习时间。</p>
          <button type="button" className="button primary" onClick={onBack}>
            继续探索新词族
          </button>
        </div>
      )}

      {words.length > 0 && (
        <section className="review-list-section">
          <div className="section-heading">
            <h2>已收藏词条（{words.length}）</h2>
          </div>
          <div className="review-saved-list">
            {words.map((item) => (
              <div key={item.id} className="review-saved-item">
                <div>
                  <strong>{item.word}</strong>
                  <span>{item.meaning}</span>
                  <small>
                    词根 {item.root} · 下次复习：{new Date(item.card.due).toLocaleDateString()}
                  </small>
                </div>
                <div className="review-saved-actions">
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => onOpenFamily(item.slug)}
                  >
                    看图谱
                  </button>
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`移出 ${item.word}`}
                    onClick={() => onRemove(item.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
