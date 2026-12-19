<template>
  <span class="mastery-progress" :class="{ 'mastery-progress--compact': compact }">
    <span class="text-weight-bold">過關進度</span>
    <span class="mastery-progress__dots" aria-hidden="true">
      <span
        v-for="step in MASTERED_STREAK"
        :key="step"
        class="mastery-progress__dot"
        :class="{ 'mastery-progress__dot--on': step <= streak }"
      />
    </span>
    <span>{{ remaining ? `再答對 ${remaining} 次就過關` : '已過關！' }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { MASTERED_STREAK } from '../domain/practice';

const props = defineProps<{ streak: number; compact?: boolean }>();
const remaining = computed(() => Math.max(0, MASTERED_STREAK - props.streak));
</script>

<style scoped lang="scss">
.mastery-progress,
.mastery-progress__dots {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 5px;
}
.mastery-progress {
  color: var(--app-muted);
  font-size: 0.875rem;
}
.mastery-progress--compact {
  font-size: 0.75rem;
  line-height: 1.2;
}
.mastery-progress__dot {
  width: 0.75em;
  height: 0.75em;
  border-radius: 50%;
  background: var(--app-line);
}
.mastery-progress__dot--on {
  background: $positive;
}
</style>
