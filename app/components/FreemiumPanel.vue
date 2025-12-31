<script setup lang="ts">
const props = defineProps<{
  totalHabits: number;
  completedToday: number;
  onUpgrade: () => void;
  isPremium: boolean;
  calmMode: boolean;
  onToggleCalm: () => void;
  graceLeft: number;
  maxGrace: number;
}>();
</script>

<template>
  <ContentBox class="mb-4 flex flex-col gap-4 bg-white/5 p-4 text-sm leading-relaxed text-white/90">
    <div class="flex items-center justify-between gap-2">
      <div class="flex flex-col">
        <p class="text-xs uppercase tracking-wide text-white/50">Today's Focus</p>
        <p class="text-lg font-semibold">{{ completedToday }} / {{ totalHabits || 1 }} habits done</p>
      </div>
      <div class="flex items-center gap-2 text-xs text-white/70">
        <span class="rounded-full bg-white/10 px-3 py-1">Calm mode: {{ calmMode ? 'On' : 'Off' }}</span>
        <button class="button bg-white/15 px-3 py-1 hover:bg-white/20" @click.stop="onToggleCalm">Toggle Calm</button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
      <div class="rounded-2xl bg-black/20 p-3">
        <div class="text-xs uppercase tracking-wide text-white/40">Free plan</div>
        <p class="text-base font-semibold">Create up to 3 habits</p>
        <p class="text-xs text-white/60">Soft reminders and simple streaks are included.</p>
      </div>
      <div class="rounded-2xl bg-black/20 p-3">
        <div class="text-xs uppercase tracking-wide text-white/40">Premium extras</div>
        <p class="text-base font-semibold">Unlimited habits & smart nudges</p>
        <p class="text-xs text-white/60">Multiple reminders, streak protection, and Calm Mode.</p>
      </div>
      <div class="rounded-2xl bg-black/20 p-3">
        <div class="text-xs uppercase tracking-wide text-white/40">Grace days</div>
        <p class="text-base font-semibold">{{ graceLeft }} of {{ maxGrace }} left</p>
        <p class="text-xs text-white/60">We automatically save streaks when you need breathing room.</p>
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-2 text-xs text-white/70">
      <span class="rounded-full bg-green-500/20 px-3 py-1 text-green-200">Calm, judgment-free language</span>
      <span class="rounded-full bg-green-500/20 px-3 py-1 text-green-200">Simple progress feedback</span>
      <span class="rounded-full bg-green-500/20 px-3 py-1 text-green-200">Weekly reflections</span>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-green-500/20 via-green-400/20 to-cyan-400/15 p-4">
      <div>
        <p class="text-sm font-semibold">{{ isPremium ? 'Premium active' : 'Upgrade to unlock everything' }}</p>
        <p class="text-xs text-white/80">No API keys stored here. Add your billing provider keys in <code>.env</code> when you are ready.</p>
      </div>
      <button class="button bg-green-400 px-4 py-2 font-semibold text-black/80 hover:bg-green-300" @click="onUpgrade">
        {{ isPremium ? 'Switch to free preview' : 'Try Premium locally' }}
      </button>
    </div>
  </ContentBox>
</template>
