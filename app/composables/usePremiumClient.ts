const defaultGraceDays = 2;

export function usePremiumClient() {
  const isPremium = useCookie<boolean>('habit-premium', { default: () => false });
  const calmMode = useCookie<boolean>('habit-calm-mode', { default: () => false });
  const graceDaysUsed = useCookie<number>('habit-grace-days-used', { default: () => 0 });

  const maxGraceDays = computed(() => (isPremium.value ? defaultGraceDays : 0));
  const graceDaysLeft = computed(() => Math.max(0, maxGraceDays.value - (graceDaysUsed.value || 0)));

  const togglePremium = () => {
    isPremium.value = !isPremium.value;
    // Reset grace day usage when switching tiers
    if (!isPremium.value) {
      graceDaysUsed.value = 0;
      calmMode.value = false;
    }
  };

  const toggleCalmMode = () => {
    if (!isPremium.value) return;
    calmMode.value = !calmMode.value;
  };

  const useGraceDay = () => {
    if (!isPremium.value) return false;
    if ((graceDaysUsed.value || 0) >= maxGraceDays.value) return false;
    graceDaysUsed.value = (graceDaysUsed.value || 0) + 1;
    return true;
  };

  return {
    isPremium,
    calmMode,
    graceDaysUsed,
    maxGraceDays,
    graceDaysLeft,
    togglePremium,
    toggleCalmMode,
    useGraceDay,
  };
}
