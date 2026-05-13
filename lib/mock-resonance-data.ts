// lib/mock-resonance-data.ts

import {
  ResonanceData,
  ChartDataPoint,
} from "@/types/resonance";

export const mockResonanceData: ResonanceData = {
  personaTitle: "The Caffeinated Rust-Lord",

  vibeSummary:
    "High discipline. Niche taste. Controlled chaos.",

  roast:
    "You write perfectly structured code but your listening history is 80% underground rage-phonk. You are using algorithms to suppress your inner chaos. Are you okay?",

  careerAudit:
    "Your commit consistency is exceptional. Pairing this with your high-energy listening preference indicates you are highly reliable during crunch times, but your signal mapping suggests a severe risk of burnout.",

  metrics: {
    discipline: 85,
    chaos: 68,
    creativity: 72,
    energy: 94,
    mainstream: 18,
  },
};

export const mockChartData: ChartDataPoint[] = [
  {
    subject: "Discipline",
    value: mockResonanceData.metrics.discipline,
    fullMark: 100,
  },
  {
    subject: "Chaos",
    value: mockResonanceData.metrics.chaos,
    fullMark: 100,
  },
  {
    subject: "Creativity",
    value: mockResonanceData.metrics.creativity,
    fullMark: 100,
  },
  {
    subject: "Energy",
    value: mockResonanceData.metrics.energy,
    fullMark: 100,
  },
  {
    subject: "Mainstream",
    value: mockResonanceData.metrics.mainstream,
    fullMark: 100,
  },
];