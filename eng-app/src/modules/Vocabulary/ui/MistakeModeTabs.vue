<template>
  <div class="app-card mode-tabs" role="tablist" aria-label="練習模式">
    <button
      ref="topicsTab"
      type="button"
      role="tab"
      :aria-selected="mode === 'topics'"
      :tabindex="mode === 'topics' ? 0 : -1"
      @click="emit('select', 'topics')"
      @keydown.left.prevent="mistakesTab?.focus()"
      @keydown.right.prevent="mistakesTab?.focus()"
    >
      {{ topicsLabel }}
    </button>
    <button
      ref="mistakesTab"
      type="button"
      role="tab"
      :aria-selected="mode === 'mistakes'"
      :tabindex="mode === 'mistakes' ? 0 : -1"
      @click="emit('select', 'mistakes')"
      @keydown.left.prevent="topicsTab?.focus()"
      @keydown.right.prevent="topicsTab?.focus()"
    >
      {{ mistakesLabel }}
      <span v-if="count > 0" class="mode-tabs__count">{{ count }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useTemplateRef } from 'vue';

type Mode = 'topics' | 'mistakes';

defineProps<{ mode: Mode; count: number; topicsLabel: string; mistakesLabel: string }>();
const emit = defineEmits<{ select: [mode: Mode] }>();

const topicsTab = useTemplateRef<HTMLButtonElement>('topicsTab');
const mistakesTab = useTemplateRef<HTMLButtonElement>('mistakesTab');
</script>

<style scoped lang="scss">
.mode-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
  padding: 4px;
}

.mode-tabs button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 48px;
  padding: 4px 8px;
  border: 0;
  border-radius: calc(var(--app-radius) - 4px);
  background: #fff;
  color: var(--app-ink);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.mode-tabs button[aria-selected='true'] {
  background: $primary;
  color: #fff;
}

.mode-tabs button:focus-visible {
  outline: 2px solid var(--app-ink);
  outline-offset: -3px;
}

.mode-tabs__count {
  display: grid;
  place-items: center;
  width: 2.5em;
  height: 2.5em;
  flex-shrink: 0;
  border-radius: 50%;
  background: $negative;
  color: #fff;
  font-size: 0.75rem;
}
</style>
