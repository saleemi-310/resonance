// app/page.tsx

import AnalysisCard from "@/components/AnalysisCard";
import ResonanceChart from "@/components/ResonanceChart";

export default function Home() {
  return (
    <main className="min-h-screen bg-black p-8 font-sans text-zinc-100 selection:bg-emerald-500/30">
      <div className="mx-auto mt-12 max-w-4xl space-y-12">
        {/* Header */}
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            RESONANCE
          </h1>

          <p className="text-zinc-400">
            Cross-platform behavioral signal synthesis.
          </p>
        </div>

        {/* Dashboard */}
        <div className="mx-auto max-w-2xl">
          <ResonanceChart />

          <AnalysisCard />
        </div>
      </div>
    </main>
  );
}