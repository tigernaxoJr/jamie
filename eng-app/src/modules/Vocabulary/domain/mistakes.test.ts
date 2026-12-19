import { describe, expect, it } from 'vitest';
import { isMistake, mistakeWords } from './mistakes';
import { applyAnswer, QuizWord } from './QuizWord';

describe('isMistake', () => {
  it('從沒答錯過的字不收錄', () => {
    const word = new QuizWord(1, 'apple', '蘋果');
    expect(isMistake(word)).toBe(false);
    applyAnswer(word, true);
    expect(isMistake(word)).toBe(false);
  });

  it('答對一次仍在，連續答對三次移出，再答錯就收回', () => {
    const word = new QuizWord(1, 'apple', '蘋果');
    applyAnswer(word, false);
    applyAnswer(word, true);
    expect(isMistake(word)).toBe(true);
    applyAnswer(word, true);
    expect(isMistake(word)).toBe(true);
    applyAnswer(word, true);
    expect(isMistake(word)).toBe(false);
    applyAnswer(word, false);
    expect(isMistake(word)).toBe(true);
  });
});

describe('mistakeWords', () => {
  it('篩掉未收錄的字，忽略大小寫去重並保留第一筆', () => {
    const first = new QuizWord(1, 'Right', '右邊');
    const duplicate = new QuizWord(2, 'right', '正確的');
    const neverWrong = new QuizWord(3, 'left', '左邊');
    applyAnswer(first, false, 10);
    applyAnswer(duplicate, false, 20);

    expect(mistakeWords([first, duplicate, neverWrong])).toEqual([first]);
  });

  it('依連續答錯次數、連續答對次數、最近答錯時間排序', () => {
    const mostErrors = new QuizWord(1, 'apple', '蘋果');
    const olderError = new QuizWord(2, 'pear', '梨子');
    const newerError = new QuizWord(3, 'grape', '葡萄');
    const twoCorrect = new QuizWord(4, 'peach', '桃子');
    const oneCorrect = new QuizWord(5, 'plum', '李子');
    applyAnswer(mostErrors, false, 1);
    applyAnswer(mostErrors, false, 2);
    applyAnswer(olderError, false, 3);
    applyAnswer(newerError, false, 4);
    applyAnswer(twoCorrect, false, 5);
    applyAnswer(twoCorrect, true, 6);
    applyAnswer(twoCorrect, true, 7);
    applyAnswer(oneCorrect, false, 2);
    applyAnswer(oneCorrect, true, 3);

    expect(mistakeWords([twoCorrect, olderError, oneCorrect, newerError, mostErrors])).toEqual([
      mostErrors,
      newerError,
      olderError,
      oneCorrect,
      twoCorrect,
    ]);
  });
});
