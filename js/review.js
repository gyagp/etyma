const STORAGE_KEY = 'etyma.review.v1';
const DAY_MS = 24 * 60 * 60 * 1000;

export function loadReviewWords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list
      .map((item) => {
        const dueMs = new Date(item?.card?.due).getTime();
        if (!item?.id || !item?.word || !Number.isFinite(dueMs)) return null;
        return {
          ...item,
          card: {
            due: new Date(dueMs).toISOString(),
            reps: Number(item.card.reps) || 0,
            lapses: Number(item.card.lapses) || 0,
            intervalDays: Number(item.card.intervalDays ?? item.card.scheduled_days) || 0,
            ease: Number(item.card.ease) || 2.5,
            last_review: item.card.last_review || null,
          },
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function saveReviewWords(words) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
  } catch {
    // Ignore private mode quota errors
  }
}

export function createReviewWord(family, item, now = new Date()) {
  return {
    id: item.word.trim().toLowerCase(),
    word: item.word,
    meaning: item.meaning,
    literal: item.literal,
    root: family.root,
    slug: family.slug,
    example: item.example,
    exampleZh: item.exampleZh,
    imageUrl: item.imageUrl || '',
    card: {
      due: now.toISOString(),
      reps: 0,
      lapses: 0,
      intervalDays: 0,
      ease: 2.5,
      last_review: null,
    },
  };
}

// Lightweight SM-2 / FSRS-inspired spaced repetition scheduler (zero dependencies).
// grade: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
export function gradeReviewWord(entry, grade, now = new Date()) {
  const prev = entry.card || { reps: 0, lapses: 0, intervalDays: 0, ease: 2.5 };
  let reps = prev.reps || 0;
  let lapses = prev.lapses || 0;
  let ease = prev.ease || 2.5;
  let intervalDays = prev.intervalDays || 0;
  let nextDueMs = now.getTime();

  if (grade === 1) {
    reps = 0;
    lapses += 1;
    ease = Math.max(1.3, ease - 0.2);
    intervalDays = 0;
    nextDueMs = now.getTime() + 10 * 60 * 1000; // 10 minutes
  } else if (grade === 2) {
    reps += 1;
    ease = Math.max(1.3, ease - 0.15);
    intervalDays = reps === 1 ? 0.5 : Math.max(1, Math.round(intervalDays * 1.2));
    nextDueMs = now.getTime() + intervalDays * DAY_MS;
  } else if (grade === 3) {
    reps += 1;
    intervalDays = reps === 1 ? 1 : reps === 2 ? 4 : Math.max(2, Math.round(intervalDays * ease));
    nextDueMs = now.getTime() + intervalDays * DAY_MS;
  } else {
    reps += 1;
    ease = Math.min(3.2, ease + 0.15);
    intervalDays = reps === 1 ? 4 : Math.max(4, Math.round(intervalDays * ease * 1.3));
    nextDueMs = now.getTime() + intervalDays * DAY_MS;
  }

  return {
    ...entry,
    card: {
      due: new Date(nextDueMs).toISOString(),
      reps,
      lapses,
      intervalDays,
      ease,
      last_review: now.toISOString(),
    },
  };
}

export function dueReviewWords(words, now = new Date()) {
  const nowMs = now.getTime();
  return words
    .filter((item) => new Date(item.card.due).getTime() <= nowMs)
    .sort((a, b) => new Date(a.card.due).getTime() - new Date(b.card.due).getTime());
}
