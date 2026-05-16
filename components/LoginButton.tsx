// components/LoginButton.tsx

"use client";

import { signIn } from "next-auth/react";
import { GitMerge, Headphones } from "lucide-react";

export default function LoginButton() {
  return (
    <div className="flex flex-col items-center space-y-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-zinc-100">
          Initiate Synthesis
        </h2>

        <p className="text-sm text-zinc-400">
          Choose a platform to generate a behavioral signal profile.
        </p>
      </div>

      {/* Provider Buttons */}
      <div className="flex w-full flex-col space-y-3 sm:flex-row sm:space-x-3 sm:space-y-0">
        {/* GitHub */}
        <button
          onClick={() => signIn("github")}
          className="flex flex-1 items-center justify-center space-x-2 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-black transition-all duration-200 hover:bg-emerald-400"
        >
          <GitMerge size={18} />

          <span>GitHub</span>
        </button>

        {/* Spotify */}
        <button
          onClick={() => signIn("spotify")}
          className="flex flex-1 items-center justify-center space-x-2 rounded-lg bg-[#1DB954] px-6 py-3 font-semibold text-black transition-all duration-200 hover:bg-[#1ed760]"
        >
          <Headphones size={18} />

          <span>Spotify</span>
        </button>
      </div>
    </div>
  );
}