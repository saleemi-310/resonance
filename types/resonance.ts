// types/resonance.ts

export interface ResonanceMetrics {
  discipline: number;
  chaos: number;
  creativity: number;
  energy: number;
  mainstream: number;
}

export interface ResonanceData {
  personaTitle: string;
  vibeSummary: string;
  roast: string;
  careerAudit: string;
  metrics: ResonanceMetrics;
}

export interface ChartDataPoint {
  subject: string;
  value: number;
  fullMark: number;
}