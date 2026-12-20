<template>
  <q-dialog v-model="open" :aria-labelledby="titleId">
    <q-card class="word-preview">
      <q-card-section class="word-preview__head row items-center no-wrap">
        <div>
          <h2 :id="titleId" class="text-h6 text-primary q-ma-none">{{ category.name }}單字</h2>
          <div class="text-muted">共 {{ wordCount }} 個單字</div>
        </div>
        <q-space />
        <q-btn flat round color="primary" icon="close" aria-label="關閉單字清單" v-close-popup />
      </q-card-section>

      <q-card-section class="word-preview__list">
        <p v-if="!groups.length" class="text-center text-muted q-ma-none">這裡還沒有單字</p>
        <section v-for="{ topic, words } in groups" :key="topic.id" class="word-preview__group">
          <h3 v-if="category.parentId === null" class="word-preview__topic q-ma-none">
            {{ topic.name }}
          </h3>
          <ul class="q-ma-none q-pa-none">
            <li v-for="word in words" :key="word.id" class="word-preview__word">
              <strong lang="en">{{ word.english }}</strong>
              <span>{{ word.chinese }}</span>
            </li>
          </ul>
        </section>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue';
import { getCategoryWordGroups } from '../api/categoryWords';
import type { Category } from '../domain';

const props = defineProps<{ category: Category; categories: Category[] }>();
const open = defineModel<boolean>({ required: true });

const titleId = useId();
const groups = computed(() => getCategoryWordGroups(props.category, props.categories));
const wordCount = computed(() =>
  groups.value.reduce((count, { words }) => count + words.length, 0),
);
</script>

<style scoped lang="scss">
.q-card.word-preview {
  width: min(100%, 32rem);
  max-height: min(84dvh, 44rem);
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
}
.word-preview__head {
  flex-shrink: 0;
  gap: 8px;
  background: #eff8ff;
  border-bottom: 1px solid var(--app-line);
}
.word-preview__head .q-btn {
  min-width: 44px;
  min-height: 44px;
}
.word-preview__list {
  overflow-y: auto;
  overscroll-behavior: contain;
}
.word-preview__group + .word-preview__group {
  margin-top: 12px;
}
.word-preview__topic {
  padding: 6px 10px;
  border-radius: 8px;
  background: #eff8ff;
  color: var(--q-primary);
  font-size: 1rem;
  line-height: 1.5;
}
.word-preview__word {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: baseline;
  gap: 12px;
  padding: 10px 4px;
  font-size: 1rem;
  overflow-wrap: anywhere;
}
.word-preview__word + .word-preview__word {
  border-top: 1px solid var(--app-line);
}
</style>
