import type { Category } from '../domain';
import { loadWordPreviews } from '../infra/WordBank';

/** 主題顯示自己的單字，級別則依照主題順序分組。 */
export const getCategoryWordGroups = (category: Category, categories: readonly Category[]) => {
  const topics =
    category.parentId === null
      ? categories.filter(({ parentId }) => parentId === category.id)
      : [category];

  return topics
    .map((topic) => ({ topic, words: loadWordPreviews(topic.id) }))
    .filter(({ words }) => words.length > 0);
};
