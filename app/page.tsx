// app/page.tsx

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

import ResonanceChart from "@/components/ResonanceChart";
import AnalysisCard from "@/components/AnalysisCard";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";

export default async function Home() {
  const session = await getServerSession(authOptions);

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

            {/* Top Controls */}
            <div className="flex justify-end">
              <LogoutButton />
            </div>

            <ResonanceChart />

            <AnalysisCard />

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