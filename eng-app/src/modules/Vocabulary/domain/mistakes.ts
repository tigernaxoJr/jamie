import { MASTERED_STREAK } from './practice';
import type { AnswerRecords, QuizWord } from './QuizWord';

export const isMistake = (rec: AnswerRecords): boolean =>
  rec.errorRec.count > 0 && rec.correctRec.consecutive < MASTERED_STREAK;

export const mistakeWords = (words: QuizWord[]): QuizWord[] => {
  const seen = new Set<string>();
  return words
    .filter((word) => {
      const key = word.english.toLowerCase();
      if (!isMistake(word) || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort(
      (a, b) =>
        b.errorRec.consecutive - a.errorRec.consecutive ||
        a.correctRec.consecutive - b.correctRec.consecutive ||
        b.errorRec.lastTime - a.errorRec.lastTime,
    );
};
