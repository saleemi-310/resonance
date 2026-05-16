// lib/trait-engine.ts

export interface ResonanceMetrics {
  discipline: number;
  chaos: number;
  energy: number;
  creativity: number;
  mainstream: number;
}

export function deriveTraits(metrics: ResonanceMetrics): string[] {
  const traits: string[] = [];

  // Contradictions & tension
  if (metrics.discipline > 70 && metrics.chaos > 50) {
    traits.push("Controlled Chaos");
  }

  if (metrics.creativity > 70 && metrics.mainstream < 40) {
    traits.push("Novelty-Seeking");
  }

  if (metrics.energy < 40 && metrics.discipline > 70) {
    traits.push("Quiet Grinder");
  }

  if (metrics.chaos > 70 && metrics.discipline < 40) {
    traits.push("Reckless Architect");
  }

  if (metrics.mainstream > 70 && metrics.energy > 70) {
    traits.push("Trend-Riding Workhorse");
  }

  // Baseline behaviors
  if (metrics.discipline > 85) {
    traits.push("Highly Structured");
  }

  if (metrics.energy > 80) {
    traits.push("Hyperactive Output");
  }

  if (metrics.chaos < 20) {
    traits.push("Strictly Algorithmic");
  }

  if (metrics.creativity > 80) {
    traits.push("Exploratory Behavior");
  }

  // Fallback
  if (traits.length === 0) {
    traits.push("Enigmatic Neutrality");
  }

  // Remove duplicates
  const uniqueTraits = [...new Set(traits)];

  // Keep Gemini focused
  return uniqueTraits.slice(0, 3);
}