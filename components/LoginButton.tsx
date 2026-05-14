// components/LoginButton.tsx

"use client";

import { signIn } from "next-auth/react";
import { GitMerge } from "lucide-react";

export default function LoginButton() {
  return (
    <div className="flex flex-col items-center space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
      
      <h2 className="text-xl font-semibold text-zinc-100">
        Initiate Synthesis
      </h2>

      <p className="text-sm text-zinc-400">
        Connect your GitHub account to begin behavioral signal analysis.
      </p>

      <button
        onClick={() => signIn("github")}
        className="mt-4 flex items-center space-x-3 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-black transition-all duration-200 hover:bg-emerald-400"
      >
        <GitMerge size={20} />

        <span>Connect GitHub</span>
      </button>
    </div>
  );
}