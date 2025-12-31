<script setup lang="ts">
import { format, isSameDay, parseISO, subDays } from 'date-fns';

const props = defineProps<{ habits: Habit[]; calmMode?: boolean }>();

const today = new Date();
const weekStart = subDays(today, 6);

const completedToday = computed(() =>
  props.habits.filter(habit => habit.completeDays?.some(day => isSameDay(parseISO(day), today))),
);

const weeklyCounts = computed(() =>
  props.habits.map(habit => ({
    id: habit.id,
    title: habit.title,
    count: habit.completeDays?.filter(day => parseISO(day) >= weekStart && parseISO(day) <= today).length || 0,
  })),
);

const bestHabit = computed(() => weeklyCounts.value.sort((a, b) => b.count - a.count)[0]);
const mostMissed = computed(() => weeklyCounts.value.sort((a, b) => a.count - b.count)[0]);

const consistencyScore = computed(() => {
  const totalPossible = props.habits.length * 7 || 1;
  const completed = weeklyCounts.value.reduce((sum, item) => sum + item.count, 0);
  return Math.round((completed / totalPossible) * 100);
});
</script>

<template>
  <ContentBox class="flex flex-col gap-3 bg-white/5 p-4 text-sm text-white/90">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-xs uppercase tracking-wide text-white/60">Weekly reflection</p>
        <p class="text-lg font-semibold">You showed up {{ weeklyCounts.reduce((sum, item) => sum + item.count, 0) }} times this week.</p>
      </div>
      <span class="rounded-full bg-white/10 px-3 py-1 text-xs">Consistency score: {{ consistencyScore }}%</span>
    </div>
    <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
      <div class="rounded-2xl bg-black/20 p-3">
        <p class="text-xs uppercase tracking-wide text-white/60">Most steady</p>
        <p class="text-base font-semibold">{{ bestHabit?.title || 'Keep going' }}</p>
        <p class="text-xs text-white/70">Completed {{ bestHabit?.count || 0 }} times this week.</p>
      </div>
      <div class="rounded-2xl bg-black/20 p-3">
        <p class="text-xs uppercase tracking-wide text-white/60">Needs support</p>
        <p class="text-base font-semibold">{{ mostMissed?.title || 'Set a gentle goal' }}</p>
        <p class="text-xs text-white/70">This one could use a reminder and a calm nudge.</p>
      </div>
    </div>
    <div class="rounded-2xl bg-black/20 p-3">
      <p class="text-xs uppercase tracking-wide text-white/60">Gentle note</p>
      <p class="text-sm text-white/80">
        {{ calmMode ? 'Numbers are tucked away. Focus on the habit, not the pressure.' : 'You are building something meaningful—one small action at a time.' }}
      </p>
    </div>
  </ContentBox>
</template>
