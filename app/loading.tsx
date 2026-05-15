// app/loading.tsx

import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black font-sans text-zinc-100">
      <div className="flex flex-col items-center space-y-6 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-emerald-500" />

        <div className="space-y-2">
          <h2 className="animate-pulse text-xl font-semibold tracking-widest text-emerald-400">
            SYNTHESIZING SIGNALS
          </h2>

          <p className="text-sm text-zinc-500">
            Querying behavioral layers across GitHub...
          </p>
        </div>

        {/* subtle ambient glow */}
        <div className="absolute -z-10 h-32 w-32 rounded-full bg-emerald-500/20 blur-[50px]" />
      </div>
    </main>
  );
}