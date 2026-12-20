import { describe, expect, it } from 'vitest';
import Categories from '../infra/Category';
import Cat1 from '../infra/WordBank/Cat1';
import Cat10 from '../infra/WordBank/Cat10';
import { getCategoryWordGroups } from './categoryWords';

describe('getCategoryWordGroups', () => {
  it('只列出指定主題，並保留題庫的英中原文與順序', () => {
    const topic = { id: '1_1', name: '數字', parentId: '1' };
    const expected = Cat1.filter((word) => word.categories.includes(topic.id)).map(
      ({ english, chinese }) => ({ english, chinese }),
    );
    expect(expected[0]).toEqual({ english: 'one', chinese: '一' });

    const groups = getCategoryWordGroups(topic, Categories);

    expect(groups.map((group) => group.topic)).toEqual([topic]);
    expect(
      groups.flatMap(({ words }) => words.map(({ english, chinese }) => ({ english, chinese }))),
    ).toEqual(expected);
  });

  it('整級依類別定義分組，列出該級每一筆單字', () => {
    const level = { id: '10', name: '第十級', parentId: null };
    const topics = Categories.filter(({ parentId }) => parentId === level.id);
    const groups = getCategoryWordGroups(level, Categories);

    expect(groups.map(({ topic }) => topic)).toEqual(topics);
    expect(
      groups.flatMap(({ words }) => words.map(({ english, chinese }) => ({ english, chinese }))),
    ).toEqual(Cat10.map(({ english, chinese }) => ({ english, chinese })));
  });

  it('題庫裡沒有單字時回傳空清單', () => {
    const level = { id: 'empty', name: '空級別', parentId: null };
    const topic = { id: 'empty-topic', name: '空主題', parentId: level.id };

    expect(getCategoryWordGroups(level, [level, topic])).toEqual([]);
    expect(getCategoryWordGroups(topic, [level, topic])).toEqual([]);
  });
});
