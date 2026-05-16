// app/page.tsx

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

import { extractGithubSignals } from "@/services/github";
import { extractSpotifySignals } from "@/services/spotify";
import { generateInsights } from "@/services/gemini";

import {
  deriveTraits,
  ResonanceMetrics,
} from "@/lib/trait-engine";

import { ChartDataPoint } from "@/types/resonance";

import ResonanceChart from "@/components/ResonanceChart";
import AnalysisCard from "@/components/AnalysisCard";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";

export default async function Home() {
  const session = await getServerSession(authOptions);

  let chartData: ChartDataPoint[] = [
    { subject: "Discipline", value: 25, fullMark: 100 },
    { subject: "Chaos", value: 25, fullMark: 100 },
    { subject: "Energy", value: 25, fullMark: 100 },
    { subject: "Creativity", value: 25, fullMark: 100 },
    { subject: "Mainstream", value: 25, fullMark: 100 },
  ];

  let personaTitle = "Awaiting Signal";

  let vibeSummary =
    "Extracting behavioral patterns...";

  let roast =
    "Your digital footprint is quiet. Either you're early-stage or intentionally invisible.";

  let careerAudit =
    "No verified behavioral signals yet. Connect a data source to begin analysis.";

  let traits: string[] = [];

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
      const metrics: ResonanceMetrics = {
        discipline: githubSignals.discipline,
        chaos: githubSignals.chaos,
        energy: githubSignals.energy,

        // Creativity heuristic
        creativity: Math.round(
          Math.min(
            githubSignals.topLanguages.length * 12 +
              githubSignals.chaos * 0.3,
            100
          )
        ),

        mainstream: 50,
      };

      chartData = [
        {
          subject: "Discipline",
          value: metrics.discipline,
          fullMark: 100,
        },
        {
          subject: "Chaos",
          value: metrics.chaos,
          fullMark: 100,
        },
        {
          subject: "Energy",
          value: metrics.energy,
          fullMark: 100,
        },
        {
          subject: "Creativity",
          value: metrics.creativity,
          fullMark: 100,
        },
        {
          subject: "Mainstream",
          value: metrics.mainstream,
          fullMark: 100,
        },
      ];

      if (githubSignals.isEmpty) {
        personaTitle = "The Digital Ghost";

        vibeSummary =
          "No repositories detected. Silent observer profile.";

        roast =
          "You connected GitHub with zero public repositories. That’s either stealth mode or observational-only usage.";

        careerAudit =
          "No measurable coding activity found. Signal strength too low for behavioral classification.";

        traits = ["Ghost Profile"];
      } else {
        traits = deriveTraits(metrics);

        const languageSummary =
          githubSignals.topLanguages.length > 0
            ? githubSignals.topLanguages.join(", ")
            : "No dominant languages detected";

        vibeSummary = `Primary languages: ${languageSummary}`;

        const aiProfile = await generateInsights({
          provider: "github",
          metrics,
          topItems: githubSignals.topLanguages,
          traits,
        });

        personaTitle = aiProfile.archetype;
        roast = aiProfile.roast;
        careerAudit = aiProfile.careerAudit;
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
      const metrics: ResonanceMetrics = {
        discipline: spotifySignals.discipline,
        chaos: spotifySignals.chaos,
        energy: spotifySignals.energy,
        creativity: spotifySignals.creativity,
        mainstream: spotifySignals.mainstream,
      };

      chartData = [
        {
          subject: "Discipline",
          value: metrics.discipline,
          fullMark: 100,
        },
        {
          subject: "Chaos",
          value: metrics.chaos,
          fullMark: 100,
        },
        {
          subject: "Energy",
          value: metrics.energy,
          fullMark: 100,
        },
        {
          subject: "Creativity",
          value: metrics.creativity,
          fullMark: 100,
        },
        {
          subject: "Mainstream",
          value: metrics.mainstream,
          fullMark: 100,
        },
      ];

      if (spotifySignals.isEmpty) {
        personaTitle = "The Silent Listener";

        vibeSummary =
          "No recent listening history detected.";

        roast =
          "You connected Spotify but have no measurable listening pattern. That’s either silence or reset behavior.";

        careerAudit =
          "Insufficient audio data for behavioral modeling.";

        traits = ["Signal Deficient"];
      } else {
        traits = deriveTraits(metrics);

        const artistSummary =
          spotifySignals.topArtists.length > 0
            ? spotifySignals.topArtists.join(", ")
            : "Unknown taste cluster";

        vibeSummary = `Top Artists: ${artistSummary}`;

        const aiProfile = await generateInsights({
          provider: "spotify",
          metrics,
          topItems: spotifySignals.topArtists,
          traits,
        });

        personaTitle = aiProfile.archetype;
        roast = aiProfile.roast;
        careerAudit = aiProfile.careerAudit;
      }
    }
  }

  return (
    <main className="min-h-screen bg-black p-8 font-sans text-zinc-100 selection:bg-emerald-500/30">
      <div className="mx-auto mt-12 max-w-4xl space-y-12">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            RESONANCE
          </h1>

          <p className="text-zinc-400">
            Cross-platform behavioral signal synthesis.
          </p>
        </div>

        {session ? (
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800/50 pb-4">
              <div className="text-xs font-semibold uppercase tracking-widest text-emerald-500/80">
                Active Source:{" "}
                {session.user.provider ?? "unknown"}
              </div>

              <LogoutButton />
            </div>

            <ResonanceChart data={chartData} />

            <AnalysisCard
              personaTitle={personaTitle}
              vibeSummary={vibeSummary}
              roast={roast}
              careerAudit={careerAudit}
              traits={traits}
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