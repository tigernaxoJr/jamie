<template>
  <q-page padding>
    <div class="page-container page-container--narrow">
      <PageTitle
        :emoji="isMistakeMode ? '📕' : '✏️'"
        :title="isMistakeMode ? '錯字本' : '單字測驗'"
        :subtitle="subtitle"
        inline-actions
      >
        <template v-if="!isSelectingCategory" #actions>
          <QuizActionsMenu
            :mistake-mode="isMistakeMode"
            @change-topic="openCategorySelection"
            @reset="handleResetQuiz"
            @clear-all="handleClearMemory"
          />
        </template>
      </PageTitle>
      <MistakeModeTabs
        class="q-mb-lg"
        :mode="mode"
        :count="mistakeCount"
        topics-label="✏️ 主題測驗"
        mistakes-label="📕 錯字本"
        @select="selectMode"
      />

      <!-- 選擇類別 -->
      <div v-if="isSelectingCategory" class="app-card q-pa-lg">
        <CategorySelector
          v-model="tempSelectedCategories"
          :categories="store.categoryOptions"
          confirm-label="開始測驗"
          sticky-confirm
          @confirm="confirmCategorySelection"
        >
          <template #title>選擇測驗主題</template>
        </CategorySelector>
      </div>

      <!-- 測驗 -->
      <template v-else>
        <div
          class="app-card quiz-card q-pa-lg"
          :class="{ 'quiz-card--correct': correctAns, 'quiz-card--wrong': errorAns }"
        >
          <template v-if="currentWord">
            <div v-if="currentCategoryInfo" class="text-center">
              <span class="pill">{{ currentCategoryInfo }}</span>
            </div>
            <div class="question">{{ currentWord.chinese }}</div>
            <div v-if="isMistakeMode" class="text-center q-mb-md">
              <MasteryProgress :streak="currentWord.correctRec.consecutive" />
            </div>

            <!-- 提示 -->
            <HintButtons
              v-if="!answerChecked"
              v-model:show-length="showLength"
              v-model:show-hint="showHint"
              v-model:show-answer="showAnswer"
              :word="currentWord.english"
            />
            <div
              v-if="!answerChecked && (showHint || showLength)"
              class="text-center text-caption text-muted q-mt-xs"
            >
              用了提示，這題答對不會算分喔
            </div>
            <div v-if="showAnswer && !answerChecked" class="text-center q-mt-xs">
              <SpeechStrip :word="currentWord.english" />
            </div>

            <!-- 結果 -->
            <AnswerFeedback
              v-if="answerChecked"
              class="q-mt-md"
              :result="correctAns ? 'correct' : errorAns ? 'wrong' : 'hinted'"
              :word="currentWord.english"
              :goal-reached="goalJustReached"
              :answer="answer"
            />
            <div
              v-if="errorAns && !isMistakeMode"
              class="text-center text-caption text-muted q-mt-sm"
            >
              📕 已收進錯字本
            </div>
            <div
              v-if="mistakeJustMastered"
              role="status"
              class="text-center text-weight-bold q-mt-sm"
            >
              {{
                mistakeCount === 0
                  ? '🎉 錯字本全部過關！'
                  : `🎉 ${currentWord.english} 過關，移出錯字本！`
              }}
            </div>

            <input
              ref="inputEl"
              v-model="answer"
              class="answer-input q-mt-lg"
              :class="{ 'answer-input--locked': answerChecked }"
              placeholder="在這裡輸入英文"
              autocomplete="off"
              autocapitalize="off"
              autocorrect="off"
              spellcheck="false"
              :readonly="answerChecked"
              @keyup.enter="() => (answerChecked ? nextQuestion() : checkAnswer())"
            />
            <q-btn
              class="full-width q-mt-md"
              :class="{ 'btn-3d': !canSkip }"
              size="lg"
              :outline="canSkip"
              :color="canSkip ? 'grey-7' : answerChecked ? 'secondary' : 'primary'"
              :icon-right="canSkip ? 'skip_next' : movesNext ? 'arrow_forward' : 'check'"
              :label="canSkip ? '跳過' : movesNext ? '下一題' : '檢查答案'"
              @click="() => (answerChecked ? nextQuestion() : checkAnswer())"
            />
          </template>

          <div v-else-if="isMistakeMode" class="text-center q-py-lg">
            <div style="font-size: 3rem">🎉</div>
            <div class="text-h6 q-mt-sm">錯字本是空的</div>
            <div class="text-muted q-mt-xs">答錯的字會自動收進來</div>
            <q-btn class="btn-3d q-mt-md" color="primary" label="回到主題測驗" to="/quiz" />
          </div>
          <div v-else class="text-center q-py-lg">
            <div style="font-size: 3rem">📭</div>
            <div class="text-h6 q-mt-sm">沒有題目</div>
            <div class="text-muted q-mt-xs">請換個主題試試看</div>
            <q-btn
              class="btn-3d q-mt-md"
              color="primary"
              label="選擇主題"
              @click="openCategorySelection"
            />
          </div>
        </div>

        <InfoStrip
          v-if="!isMistakeMode || store.words.length"
          :meta="store.meta"
          class="q-mt-lg"
          @click-stat="(type) => (statType = type)"
        />
      </template>
    </div>

    <StatWordsDialog v-model:type="statType" :words="store.words" />
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, ref, computed, nextTick, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PageTitle from 'src/components/PageTitle.vue';
import { useQuizStore } from './QuizStore';
import { DAILY_GOAL, getMistakeWords, getTodayProgress, MASTERED_STREAK } from '../index';
import { type QuizWord, WordQuizService, isCorrectAnswer, isMistake } from '../domain';
import InfoStrip from './QuizPage/InfoStrip.vue';
import SpeechStrip from './QuizPage/SpeechStrip.vue';
import AnswerFeedback from './QuizPage/AnswerFeedback.vue';
import HintButtons from './QuizPage/HintButtons.vue';
import QuizActionsMenu from './QuizPage/QuizActionsMenu.vue';
import StatWordsDialog from './QuizPage/StatWordsDialog.vue';
import CategorySelector from './CategorySelector.vue';
import MistakeModeTabs from './MistakeModeTabs.vue';
import MasteryProgress from './MasteryProgress.vue';

const quizService = new WordQuizService();
const answer = ref<string>('');
const store = useQuizStore();
const route = useRoute();
const router = useRouter();
const mode = computed(() => (route.query.mode === 'mistakes' ? 'mistakes' : 'topics'));
const isMistakeMode = computed(() => mode.value === 'mistakes');
const topicMistakeCount = ref(getMistakeWords().length);
const mistakeCount = computed(() =>
  isMistakeMode.value ? store.words.filter(isMistake).length : topicMistakeCount.value,
);
const currentWord = ref<QuizWord | undefined>(undefined);
const showHint = ref<boolean>(false);
const showLength = ref<boolean>(false);
const showAnswer = ref<boolean>(false);
const isSelectingCategory = ref(false);
const inputEl = ref<HTMLInputElement | null>(null);
const goalJustReached = ref(false);
const mistakeJustMastered = ref(false);

const subtitle = computed(() => {
  if (isMistakeMode.value) {
    return mistakeCount.value === 0
      ? '目前沒有錯字'
      : `還有 ${mistakeCount.value} 個字 · 連續答對 ${MASTERED_STREAK} 次就過關`;
  }
  return isSelectingCategory.value ? '看中文，拼出英文單字' : `這一輪共 ${store.meta.count} 個單字`;
});

const selectMode = (nextMode: typeof mode.value) => {
  if (nextMode === mode.value) return;
  void router.push(nextMode === 'mistakes' ? '/quiz?mode=mistakes' : '/quiz');
};

// Category Selection
const tempSelectedCategories = ref<string[]>([]);

const openCategorySelection = () => {
  tempSelectedCategories.value = [...store.selectedCategories];
  isSelectingCategory.value = true;
};

const confirmCategorySelection = () => {
  store.setCategories(tempSelectedCategories.value);
  isSelectingCategory.value = false;
  nextQuestion();
};

const currentCategoryInfo = computed(() => {
  if (
    !currentWord.value ||
    !currentWord.value.categories ||
    currentWord.value.categories.length === 0
  ) {
    return '';
  }
  // Assuming a word belongs to one main category for display purposes, or we pick the first one.
  const catId = currentWord.value.categories[0];
  const category = store.categoryOptions.find((c) => c.id === catId);
  if (!category) return '';

  if (category.parentId) {
    const parent = store.categoryOptions.find((c) => c.id === category.parentId);
    return parent ? `${parent.name} · ${category.name}` : category.name;
  }
  return category.name;
});

const nextQuestion = (focusInput = true) => {
  if (isMistakeMode.value) store.reloadWords();
  else topicMistakeCount.value = getMistakeWords().length;
  goalJustReached.value = false;
  mistakeJustMastered.value = false;
  answerChecked.value = false;
  correctAns.value = false;
  errorAns.value = false;
  currentWord.value = quizService.getNextQuizWord(store.words, store.lastWordIds);
  if (currentWord.value) {
    store.recordLastWord(currentWord.value.id);
  }
  answer.value = '';
  showHint.value = false;
  showLength.value = false;
  showAnswer.value = false;
  if (focusInput) void nextTick(() => inputEl.value?.focus());
};
const answerChecked = ref<boolean>(false);
const correctAns = ref<boolean>(false);
const errorAns = ref<boolean>(false);
const movesNext = computed(() => answerChecked.value || showAnswer.value);
const canSkip = computed(() => !movesNext.value && !answer.value.trim());
//
const checkAnswer = () => {
  // 沒有輸入答案就下一題
  if (!answer.value.trim()) return nextQuestion();
  // 沒有題目就略過動作，照理說不會出現這個情況
  if (!currentWord.value) return;

  // 偷看過答案就直接下一題，不算對也不算錯
  if (showAnswer.value) return nextQuestion();

  // 可接受括號內的其他寫法，例如 shoe(s) → shoes、airplane (plane) → plane
  const correct = isCorrectAnswer(answer.value, currentWord.value.english);

  answerChecked.value = true;
  // 有用提示時答對不算分；答錯一律記錄
  correctAns.value = correct && !showHint.value && !showLength.value;
  errorAns.value = !correct;
  // 立刻記錄，不等按下一題（離開頁面或重新開始時才不會遺失或記錯）
  if (correctAns.value || errorAns.value) {
    store.recordAnswer(currentWord.value.id, correctAns.value);
    if (isMistakeMode.value) {
      mistakeJustMastered.value =
        correctAns.value && currentWord.value.correctRec.consecutive === MASTERED_STREAK;
    } else {
      topicMistakeCount.value = getMistakeWords().length;
    }
    // 這一題剛好達成每日目標
    goalJustReached.value = correctAns.value && getTodayProgress().correct === DAILY_GOAL;
  }
};

/** 點統計數字時要列出的單字類型，null = 不顯示 */
const statType = ref<string | null>(null);

const syncRouteMode = (focusInput: boolean) => {
  store.setMode(mode.value);
  statType.value = null;
  isSelectingCategory.value = false;
  if (!isMistakeMode.value && store.words.length === 0) openCategorySelection();
  nextQuestion(focusInput);
};

onMounted(() => syncRouteMode(true));
watch(mode, () => syncRouteMode(false));

// 重新開始（清除當前題庫記錄）
const handleResetQuiz = () => {
  store.resetQuiz();
  nextQuestion();
};

// 清除所有記憶
const handleClearMemory = () => {
  store.clearMemory();
  nextQuestion();
};
</script>

<style scoped lang="scss">
.quiz-card {
  border: 3px solid transparent;
  transition: border-color 0.2s;
}
.quiz-card--correct {
  border-color: $positive;
  animation: pop 0.35s;
}
.quiz-card--wrong {
  border-color: $negative;
  animation: shake 0.4s;
}
.question {
  text-align: center;
  font-size: 2.4rem;
  font-weight: 900;
  line-height: 1.25;
  margin: 16px 0;
  word-break: break-word;
}
.answer-input {
  display: block;
  width: 100%;
  padding: 14px 16px;
  border: 3px solid var(--app-line);
  border-radius: 16px;
  font: inherit;
  font-size: 1.6rem;
  font-weight: 800;
  text-align: center;
  letter-spacing: 0.04em;
  color: var(--app-ink);
  background: #fff;
  outline: none;
  transition: border-color 0.15s;
  &:focus {
    border-color: $primary;
  }
  &::placeholder {
    font-size: 1.1rem;
    font-weight: 700;
    color: #a9b4c0;
  }
}
.answer-input--locked {
  background: #f7f7fb;
}
@keyframes pop {
  50% {
    transform: scale(1.02);
  }
}
@keyframes shake {
  25%,
  75% {
    transform: translateX(-6px);
  }
  50% {
    transform: translateX(6px);
  }
}
@media (max-width: 599px) {
  .question {
    font-size: 1.9rem;
  }
}
</style>
