export interface WaterEfficiencyResult {
  traditionalUsage: number;
  optimizedUsage: number;
  savedLiters: number;
  efficiencyPercent: number;
}

export function calculateWaterEfficiency(
  idealDailyUsage: number,
  actualUsage: number,
  days: number
): WaterEfficiencyResult {
  const traditionalUsage = idealDailyUsage * days;
  const optimizedUsage = actualUsage;

  const savedLiters = Math.max(traditionalUsage - optimizedUsage, 0);
  const efficiencyPercent =
    traditionalUsage === 0
      ? 0
      : (savedLiters / traditionalUsage) * 100;

  return {
    traditionalUsage,
    optimizedUsage,
    savedLiters,
    efficiencyPercent: Number(efficiencyPercent.toFixed(2))
  };
}
