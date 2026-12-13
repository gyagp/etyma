import { createEmptyCard, fsrs, Rating, type Card } from 'ts-fsrs';

export type ReviewWord = {
  id: string;
  word: string;
  meaning: string;
  literal: string;
  root: string;
  slug: string;
  example: string;
  exampleZh: string;
  imageUrl?: string;
  artId?: string;
  card: Card;
};

const STORAGE_KEY = 'etyma.review.v1';
const scheduler = fsrs({ request_retention: 0.9, enable_fuzz: false });

export function loadReviewWords(): ReviewWord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list
      .map((item: ReviewWord) => ({
        ...item,
        card: {
          ...item.card,
          due: new Date(item.card.due),
          last_review: item.card.last_review ? new Date(item.card.last_review) : undefined,
        },
      }))
      .filter((item) => item.id && item.word && Number.isFinite(item.card.due.getTime()));
  } catch {
    return [];
  }
}

export function saveReviewWords(words: ReviewWord[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
  } catch {
    // Ignore storage quota errors in private browsing modes.
  }
}

export function createReviewWord(
  input: Omit<ReviewWord, 'id' | 'card'>,
  now = new Date(),
): ReviewWord {
  return {
    ...input,
    id: input.word.toLowerCase(),
    card: createEmptyCard(now),
  };
}

export function gradeReviewWord(word: ReviewWord, grade: 1 | 2 | 3 | 4, now = new Date()): ReviewWord {
  return {
    ...word,
    card: scheduler.repeat(word.card, now)[
      grade as Rating.Again | Rating.Hard | Rating.Good | Rating.Easy
    ].card,
  };
}

export function dueReviewWords(words: ReviewWord[], now = new Date()) {
  return words
    .filter((item) => new Date(item.card.due) <= now)
    .sort((a, b) => +new Date(a.card.due) - +new Date(b.card.due));
}
