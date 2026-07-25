import { GameMode, HighScoreRecord } from '../types';

const STORAGE_KEY = 'spin_survival_high_scores_v1';

export function getHighScores(): Record<GameMode, HighScoreRecord | null> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { SINGLE: null, DOUBLE: null, CHAOS: null };
    return JSON.parse(raw);
  } catch {
    return { SINGLE: null, DOUBLE: null, CHAOS: null };
  }
}

export function saveHighScore(record: HighScoreRecord): boolean {
  try {
    const current = getHighScores();
    const existing = current[record.mode];

    if (!existing || record.score > existing.score) {
      current[record.mode] = record;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      return true; // Is new high score!
    }
    return false;
  } catch {
    return false;
  }
}
