// app/page.tsx

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { extractGithubSignals } from "@/services/github";
import { extractSpotifySignals } from "@/services/spotify";
import { ChartDataPoint } from "@/types/resonance";

import ResonanceChart from "@/components/ResonanceChart";
import AnalysisCard from "@/components/AnalysisCard";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";

export default async function Home() {
  const session = await getServerSession(authOptions);

  // Safe fallback (never empty)
  let chartData: ChartDataPoint[] = [
    { subject: "Discipline", value: 25, fullMark: 100 },
    { subject: "Chaos", value: 25, fullMark: 100 },
    { subject: "Energy", value: 25, fullMark: 100 },
    { subject: "Creativity", value: 25, fullMark: 100 },
    { subject: "Mainstream", value: 25, fullMark: 100 },
  ];

  // UI defaults
  let personaTitle = "Awaiting Signal";
  let vibeSummary = "Extracting behavioral patterns...";
  let roast =
    "Your digital footprint is quiet. Either you're early-stage or intentionally invisible.";
  let careerAudit =
    "No verified behavioral signals yet. Connect a data source to begin analysis.";

  // =========================
  // GITHUB PIPELINE
  // =========================
  if (
    session?.user?.provider === "github" &&
    session?.user?.githubUsername
  ) {
    const githubSignals = await extractGithubSignals(
      session.user.githubUsername
    );

    if (githubSignals) {
      chartData = [
        { subject: "Discipline", value: githubSignals.discipline, fullMark: 100 },
        { subject: "Chaos", value: githubSignals.chaos, fullMark: 100 },
        { subject: "Energy", value: githubSignals.energy, fullMark: 100 },
        { subject: "Creativity", value: 50, fullMark: 100 },
        { subject: "Mainstream", value: 50, fullMark: 100 },
      ];

      if (githubSignals.isEmpty) {
        personaTitle = "The Digital Ghost";
        vibeSummary = "No repositories detected. Silent observer profile.";
        roast =
          "You connected GitHub with zero public repositories. That’s either stealth mode or observational-only usage.";
        careerAudit =
          "No measurable coding activity found. Signal strength too low for behavioral classification.";
      } else {
        const languageSummary =
          githubSignals.topLanguages.length > 0
            ? githubSignals.topLanguages.join(", ")
            : "No dominant languages detected";

        personaTitle = "The Open Source Operative";
        vibeSummary = `Primary languages: ${languageSummary}`;
        roast =
          "Your commit patterns show structured chaos. Productivity spikes suggest deadline-driven coding behavior.";
        careerAudit =
          "Consistent multi-language activity detected. Strong adaptability with moderate volatility under load.";
      }
    }
  }

  // =========================
  // SPOTIFY PIPELINE
  // =========================
  else if (
    session?.user?.provider === "spotify" &&
    session?.accessToken
  ) {
    const spotifySignals = await extractSpotifySignals(
      session.accessToken
    );

    if (spotifySignals) {
      chartData = [
        { subject: "Discipline", value: spotifySignals.discipline, fullMark: 100 },
        { subject: "Chaos", value: spotifySignals.chaos, fullMark: 100 },
        { subject: "Energy", value: spotifySignals.energy, fullMark: 100 },
        { subject: "Creativity", value: spotifySignals.creativity, fullMark: 100 },
        { subject: "Mainstream", value: spotifySignals.mainstream, fullMark: 100 },
      ];

      if (spotifySignals.isEmpty) {
        personaTitle = "The Silent Listener";
        vibeSummary = "No recent listening history detected.";
        roast =
          "You connected Spotify but have no measurable listening pattern. That’s either silence or reset behavior.";
        careerAudit =
          "Insufficient audio data for behavioral modeling.";
      } else {
        const artistSummary =
          spotifySignals.topArtists.length > 0
            ? spotifySignals.topArtists.join(", ")
            : "Unknown taste cluster";

        personaTitle = "The Sonic Architect";
        vibeSummary = `Top Artists: ${artistSummary}`;
        roast =
          spotifySignals.mainstream > 60
            ? "Your taste is highly mainstream — optimized for familiarity."
            : "Your taste is niche and fragmented — high exploration behavior detected.";

        careerAudit =
          "Audio behavior suggests strong preference variance and exploratory listening patterns.";
      }
    }
  }

  // =========================
  // RENDER
  // =========================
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

            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-zinc-800/50 pb-4">
              <div className="text-xs font-semibold uppercase tracking-widest text-emerald-500/80">
                Active Source: {session.user.provider ?? "unknown"}
              </div>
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