/**
 * 答案規則：題庫英文可能帶括號補充，例如
 *   'shoe(s)'           → shoe、shoes（緊貼的短字尾視為複數或變化）
 *   'airplane (plane)'  → airplane、plane（括號內是其他寫法）
 *   'be(was, were)'     → be、was、were
 * 測驗與遊戲都用這裡的規則判斷對錯、計算字母數。
 */

const PAREN = /(\s*)\(([^)]*)\)/g;

/** 最多幾個字元的緊貼括號內容視為字尾，例如 (s)、(es) */
const MAX_SUFFIX_LENGTH = 2;

/** 主要答案：去掉括號補充，例如 'have (has, had)' → 'have' */
export const baseAnswer = (english: string): string =>
  english.replace(PAREN, '').replace(/\s+/g, ' ').trim();

/** 所有可接受的寫法（原樣大小寫） */
export const acceptedAnswers = (english: string): string[] => {
  const base = baseAnswer(english);
  const answers = new Set([base]);
  for (const [, space, inner] of english.matchAll(PAREN)) {
    for (const alt of (inner ?? '').split(',').map((s) => s.trim())) {
      if (!alt) continue;
      const isSuffix = space === '' && alt.length <= MAX_SUFFIX_LENGTH;
      answers.add(isSuffix ? base + alt : alt);
    }
  }
  return [...answers];
};

/** 比對用的正規化：忽略大小寫、多餘空白、句點 */
export const normalizeAnswer = (s: string): string =>
  s.toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();

/** 玩家輸入是否為可接受的答案 */
export const isCorrectAnswer = (input: string, english: string): boolean => {
  const typed = normalizeAnswer(input);
  return typed !== '' && acceptedAnswers(english).some((a) => normalizeAnswer(a) === typed);
};

/** 主要答案的字母數（不含空白、標點） */
export const letterCount = (english: string): number =>
  baseAnswer(english).replace(/[^a-z]/gi, '').length;

export type SpellingMark = { char: string; status: 'ok' | 'missing' | 'gap' };

/**
 * 以最長共同子序列對齊主要答案的字母，保留正確拼法的大小寫。
 * 空白、撇號等非字母照原樣保留（status 'gap'），例如 ice cream、o'clock。
 */
export const spellingDiff = (answer: string, correct: string): SpellingMark[] => {
  const full = [...baseAnswer(correct)];
  const expected = full.filter((c) => /\p{L}/u.test(c));
  const typed = answer.toLowerCase().match(/\p{L}/gu) ?? [];
  const rows = expected.map(() => new Uint32Array(typed.length + 1));
  const score = (i: number, j: number) => rows[i]?.[j] ?? 0;

  // 每一格記錄兩邊從該位置開始最多能對齊幾個字母。
  for (let i = expected.length - 1; i >= 0; i--) {
    const row = rows[i];
    if (!row) continue;
    for (let j = typed.length - 1; j >= 0; j--) {
      row[j] =
        expected[i]?.toLowerCase() === typed[j]
          ? 1 + score(i + 1, j + 1)
          : Math.max(score(i + 1, j), score(i, j + 1));
    }
  }

  let i = 0;
  let j = 0;
  return full.map((char): SpellingMark => {
    if (!/\p{L}/u.test(char)) return { char, status: 'gap' };
    const letter = char.toLowerCase();
    // 能維持最佳對齊時，優先略過使用者多打或打錯的字母。
    while (j < typed.length && letter !== typed[j] && score(i, j + 1) === score(i, j)) j++;
    i++;
    if (j < typed.length && letter === typed[j]) {
      j++;
      return { char, status: 'ok' };
    }
    return { char, status: 'missing' };
  });
};
