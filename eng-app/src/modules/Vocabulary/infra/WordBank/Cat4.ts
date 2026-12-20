import type { NewWord } from '../../domain';

const c4_1 = [
  { english: 'twenty', chinese: '二十' },
  { english: 'thirty', chinese: '三十' },
  { english: 'forty', chinese: '四十' },
  { english: 'fifty', chinese: '五十' },
  { english: 'sixty', chinese: '六十' },
  { english: 'seventy', chinese: '七十' },
  { english: 'eighty', chinese: '八十' },
  { english: 'ninety', chinese: '九十' },
  { english: 'hundred', chinese: '百' },
  { english: 'thousand', chinese: '千' },
  { english: 'million', chinese: '百萬' },
].map((w) => ({ ...w, categories: ['4_1'] })) as Array<NewWord>;

const c4_2 = [
  { english: 'a lot', chinese: '很多' },
  { english: 'several', chinese: '許多' },
  { english: 'a few', chinese: '一些 (可數)' },
  { english: 'a little', chinese: '一點 (不可數)' },
  { english: 'dozen', chinese: '一打' },
  { english: 'pair', chinese: '雙/對' },
].map((w) => ({ ...w, categories: ['4_2'] })) as Array<NewWord>;

const c4_3 = [
  { english: 'every', chinese: '每個' },
  { english: 'most', chinese: '大部分' },
  { english: 'more', chinese: '多些' },
  { english: 'half', chinese: '一半' },
  { english: 'part', chinese: '分開' },
  { english: 'few', chinese: '很少 (可數)' },
  { english: 'little', chinese: '少 (不可數)' },
].map((w) => ({ ...w, categories: ['4_3'] })) as Array<NewWord>;

const c4_4 = [
  { english: 'second', chinese: '秒' },
  { english: 'minute', chinese: '分鐘' },
  { english: 'hour', chinese: '時' },
  { english: 'day', chinese: '天' },
  { english: 'year', chinese: '年' },
  { english: "o'clock", chinese: '點鐘' },
  { english: 'a.m.', chinese: '上午 (晚上12點過後到中午12點之前)' },
  { english: 'p.m.', chinese: '下午 (中午12點過後到晚上12點之前)' },
  { english: 'time', chinese: '時間' },
  { english: 'noon', chinese: '中午' },
  { english: 'after', chinese: '在……之後' },
  { english: 'before', chinese: '在……之前' },
  { english: 'early', chinese: '早' },
  { english: 'late', chinese: '晚' },
].map((w) => ({ ...w, categories: ['4_4'] })) as Array<NewWord>;

const c4_5 = [
  { english: 'bottle', chinese: '瓶' },
  { english: 'bowl', chinese: '碗' },
  { english: 'chopsticks', chinese: '筷子' },
  { english: 'cup', chinese: '杯子' },
  { english: 'dish', chinese: '盤子' },
  { english: 'fork', chinese: '叉' },
  { english: 'knife', chinese: '刀子' },
  { english: 'spoon', chinese: '湯匙' },
].map((w) => ({ ...w, categories: ['4_5'] })) as Array<NewWord>;

const c4_6 = [
  { english: 'food', chinese: '食物' },
  { english: 'beef', chinese: '牛肉' },
  { english: 'butter', chinese: '奶油' },
  { english: 'cheese', chinese: '起司' },
  { english: 'ham', chinese: '火腿' },
  { english: 'hamburger', chinese: '漢堡' },
  { english: 'salad', chinese: '沙拉' },
  { english: 'sandwich', chinese: '三明治' },
  { english: 'soup', chinese: '湯' },
  { english: 'steak', chinese: '牛排' },
  { english: 'ice', chinese: '冰' },
  { english: 'salt', chinese: '鹽' },
  { english: 'sugar', chinese: '糖' },
].map((w) => ({ ...w, categories: ['4_6'] })) as Array<NewWord>;

const c4_7 = [
  { english: 'class', chinese: '班，或級別等次' },
  { english: 'grade', chinese: '分數或等級' },
  { english: 'line', chinese: '線' },
  { english: 'art', chinese: '美術' },
  { english: 'history', chinese: '歷史' },
  { english: 'language', chinese: '語言' },
  { english: 'life', chinese: '生命' },
  { english: 'math', chinese: '數學' },
  { english: 'music', chinese: '音樂' },
  { english: 'PE', chinese: '體育課' },
].map((w) => ({ ...w, categories: ['4_7'] })) as Array<NewWord>;

const c4_8 = [
  { english: 'circle', chinese: '圓形' },
  { english: 'shape', chinese: '形狀' },
  { english: 'square', chinese: '方' },
].map((w) => ({ ...w, categories: ['4_8'] })) as Array<NewWord>;

const c4_9 = [
  { english: 'listen', chinese: '聽' },
  { english: 'smell', chinese: '聞' },
  { english: 'say', chinese: '說 (內容)' },
  { english: 'talk', chinese: '說 (交談)' },
  { english: 'taste', chinese: '嘗' },
  { english: 'tell', chinese: '告訴' },
  { english: 'watch', chinese: '看' },
  { english: 'answer', chinese: '回答' },
  { english: 'ask', chinese: '問' },
  { english: 'call', chinese: '打電話' },
  { english: 'feel', chinese: '感覺' },
  { english: 'find', chinese: '找' },
  { english: 'help', chinese: '幫忙' },
  { english: 'know', chinese: '知道' },
  { english: 'learn', chinese: '學習' },
  { english: 'play', chinese: '玩' },
  { english: 'share', chinese: '分享' },
  { english: 'show', chinese: '表演' },
  { english: 'start', chinese: '開始' },
  { english: 'stop', chinese: '停' },
  { english: 'think', chinese: '想' },
  { english: 'try', chinese: '試' },
  { english: 'wait', chinese: '等' },
  { english: 'win', chinese: '贏' },
].map((w) => ({ ...w, categories: ['4_9'] })) as Array<NewWord>;

const c4_10 = [
  { english: 'next', chinese: '下一個' },
  { english: 'near', chinese: '近' },
  { english: 'again', chinese: '再一次' },
  { english: 'over', chinese: '結束' },
  { english: 'too', chinese: '也' },
  { english: 'very', chinese: '很' },
  { english: 'do', chinese: '做' },
  { english: 'does', chinese: '做 (第三人稱單數)' },
  { english: 'did', chinese: '做 (過去式)' },
  { english: 'done', chinese: '做 (過去分詞)' },
].map((w) => ({ ...w, categories: ['4_10'] })) as Array<NewWord>;

export default [
  ...c4_1,
  ...c4_2,
  ...c4_3,
  ...c4_4,
  ...c4_5,
  ...c4_6,
  ...c4_7,
  ...c4_8,
  ...c4_9,
  ...c4_10,
];
