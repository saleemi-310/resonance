// app/page.tsx

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { extractGithubSignals } from "@/services/github";
import { ChartDataPoint } from "@/types/resonance";

import ResonanceChart from "@/components/ResonanceChart";
import AnalysisCard from "@/components/AnalysisCard";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";

export default async function Home() {
  const session = await getServerSession(authOptions);

  // Base fallback (NEVER empty — prevents Recharts blank state)
  let chartData: ChartDataPoint[] = [
    { subject: "Discipline", value: 25, fullMark: 100 },
    { subject: "Chaos", value: 25, fullMark: 100 },
    { subject: "Energy", value: 25, fullMark: 100 },
    { subject: "Creativity", value: 25, fullMark: 100 },
    { subject: "Mainstream", value: 25, fullMark: 100 },
  ];

  // Default UI state (safe, neutral)
  let personaTitle = "Awaiting Signal";
  let vibeSummary = "Extracting behavioral patterns...";
  let roast =
    "Your digital footprint is quiet. Either you're early-stage or intentionally invisible.";
  let careerAudit =
    "No verified behavioral signals yet. Connect a data source to begin analysis.";

  if (session?.user?.username) {
       // DEV ONLY: Artificial 1-second delay to test the loading screen
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const githubSignals = await extractGithubSignals(
      session.user.username
    );

    if (githubSignals) {
      // Always compute chart baseline first
      const baseChart: ChartDataPoint[] = [
        {
          subject: "Discipline",
          value: githubSignals.discipline,
          fullMark: 100,
        },
        {
          subject: "Chaos",
          value: githubSignals.chaos,
          fullMark: 100,
        },
        {
          subject: "Energy",
          value: githubSignals.energy,
          fullMark: 100,
        },
        { subject: "Creativity", value: 50, fullMark: 100 },
        { subject: "Mainstream", value: 50, fullMark: 100 },
      ];

      chartData = baseChart;

      // EDGE CASE: Empty GitHub account
      if (githubSignals.isEmpty) {
        personaTitle = "The Digital Ghost";
        vibeSummary = "No repositories detected. Silent observer profile.";
        roast =
          "You connected GitHub with zero public repositories. That’s either stealth mode or observational-only usage.";
        careerAudit =
          "No measurable coding activity found. Signal strength too low for behavioral classification.";
      } else {
        personaTitle = "The Open Source Operative";

        vibeSummary = `Primary languages: ${githubSignals.topLanguages.join(
          ", "
        )}`;

        roast =
          "Your commit patterns show structured chaos. Productivity spikes suggest deadline-driven coding behavior.";

        careerAudit =
          "Consistent multi-language activity detected. Strong adaptability with moderate volatility under load.";
      }
    }
  }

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

        {/* Auth Gate */}
        {session ? (
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="flex justify-end">
              <LogoutButton />
            </div>

            <ResonanceChart data={chartData} />

            <AnalysisCard
              personaTitle={personaTitle}
              vibeSummary={vibeSummary}
              roast={roast}
              careerAudit={careerAudit}
            />
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-md">
            <LoginButton />
          </div>
        )}
      </div>
    </main>
  );
}