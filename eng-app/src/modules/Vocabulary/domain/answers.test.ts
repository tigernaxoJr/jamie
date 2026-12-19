import { describe, expect, it } from 'vitest';
import { acceptedAnswers, baseAnswer, isCorrectAnswer, letterCount, spellingDiff } from './answers';

describe('baseAnswer', () => {
  it('去掉括號補充', () => {
    expect(baseAnswer('shoe(s)')).toBe('shoe');
    expect(baseAnswer('have (has, had)')).toBe('have');
    expect(baseAnswer('post office')).toBe('post office');
  });
});

describe('acceptedAnswers', () => {
  it('緊貼的短字尾視為變化形', () => {
    expect(acceptedAnswers('shoe(s)')).toEqual(['shoe', 'shoes']);
  });

  it('括號內的其他寫法都接受', () => {
    expect(acceptedAnswers('airplane (plane)')).toEqual(['airplane', 'plane']);
    expect(acceptedAnswers('be(was, were)')).toEqual(['be', 'was', 'were']);
    expect(acceptedAnswers('television (TV)')).toEqual(['television', 'TV']);
  });
});

describe('isCorrectAnswer', () => {
  it('忽略大小寫、多餘空白與句點', () => {
    expect(isCorrectAnswer('Apple', 'apple')).toBe(true);
    expect(isCorrectAnswer(' post   office ', 'post office')).toBe(true);
    expect(isCorrectAnswer('mr', 'Mr.')).toBe(true);
    expect(isCorrectAnswer('tv', 'television (TV)')).toBe(true);
    expect(isCorrectAnswer('shoes', 'shoe(s)')).toBe(true);
  });

  it('答錯或空白都是錯', () => {
    expect(isCorrectAnswer('aple', 'apple')).toBe(false);
    expect(isCorrectAnswer('   ', 'apple')).toBe(false);
    expect(isCorrectAnswer('shoe(s)x', 'shoe(s)')).toBe(false);
  });
});

describe('letterCount', () => {
  it('只算主要答案的字母', () => {
    expect(letterCount('shoe(s)')).toBe(4);
    expect(letterCount('post office')).toBe(10);
    expect(letterCount('Mr.')).toBe(2);
  });
});

describe('spellingDiff', () => {
  it('標出打錯的位置，只列出正確拼法', () => {
    expect(spellingDiff('onw', 'one')).toEqual([
      { char: 'o', status: 'ok' },
      { char: 'n', status: 'ok' },
      { char: 'e', status: 'missing' },
    ]);
  });

  it('用最長共同子序列對齊漏掉的重複字母', () => {
    expect(spellingDiff('aple', 'apple').map(({ status }) => status)).toEqual([
      'ok',
      'ok',
      'missing',
      'ok',
      'ok',
    ]);
    expect(spellingDiff('apple', 'zapple').map(({ status }) => status)).toEqual([
      'missing',
      'ok',
      'ok',
      'ok',
      'ok',
      'ok',
    ]);
  });

  it('完全拼錯時，每個正確字母都標成缺少', () => {
    expect(spellingDiff('xyz', 'one').map(({ status }) => status)).toEqual([
      'missing',
      'missing',
      'missing',
    ]);
  });

  it('忽略大小寫，以不含括號的主要拼法為準，標點照原樣保留', () => {
    expect(spellingDiff('mR', 'Mr. (Mister)')).toEqual([
      { char: 'M', status: 'ok' },
      { char: 'r', status: 'ok' },
      { char: '.', status: 'gap' },
    ]);
  });

  it('多個字的答案保留空白，只比對字母', () => {
    expect(spellingDiff('icecrem', 'ice cream').map(({ status }) => status)).toEqual([
      'ok',
      'ok',
      'ok',
      'gap',
      'ok',
      'ok',
      'ok',
      'missing',
      'ok',
    ]);
  });
});
