// components/ResonanceChart.tsx

"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { mockChartData } from "@/lib/mock-resonance-data";

export default function ResonanceChart() {
  return (
    <div className="w-full h-[400px] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart
          cx="50%"
          cy="50%"
          outerRadius="70%"
          data={mockChartData}
        >
          <PolarGrid stroke="#3f3f46" />

          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#a1a1aa", fontSize: 12 }}
          />

          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#18181b",
              borderColor: "#27272a",
              color: "#f4f4f5",
            }}
            itemStyle={{
              color: "#10b981",
            }}
            labelStyle={{
              color: "#f4f4f5",
            }}
          />

          <Radar
            name="Signal Strength"
            dataKey="value"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}