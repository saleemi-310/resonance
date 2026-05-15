// components/AnalysisCard.tsx

"use client";

import { useState } from "react";
import { Briefcase, Flame } from "lucide-react";

interface AnalysisCardProps {
  personaTitle: string;
  vibeSummary: string;
  roast: string;
  careerAudit: string;
}

export default function AnalysisCard({
  personaTitle,
  vibeSummary,
  roast,
  careerAudit,
}: AnalysisCardProps) {
  const [activeMode, setActiveMode] = useState<"audit" | "roast">("audit");

  return (
    <div className="mt-8 w-full space-y-6">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-semibold text-emerald-400">
          {personaTitle}
        </h2>
        <p className="mx-auto max-w-md text-zinc-400">
          {vibeSummary}
        </p>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6">
        <div className="mx-auto mb-6 flex w-fit space-x-2 rounded-lg border border-zinc-800/50 bg-zinc-950/50 p-1">
          <button
            onClick={() => setActiveMode("audit")}
            className={`flex items-center space-x-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
              activeMode === "audit"
                ? "bg-zinc-800 text-emerald-400"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Briefcase size={16} />
            <span>Career Audit</span>
          </button>

          <button
            onClick={() => setActiveMode("roast")}
            className={`flex items-center space-x-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
              activeMode === "roast"
                ? "bg-zinc-800 text-orange-400"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Flame size={16} />
            <span>Chaos Roast</span>
          </button>
        </div>

        <div className="flex min-h-[120px] items-center justify-center px-4 text-center transition-all duration-300">
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            {activeMode === "audit" ? careerAudit : roast}
          </p>
        </div>
      </div>
    </div>
  );
}