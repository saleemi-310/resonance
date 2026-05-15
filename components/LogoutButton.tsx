// components/LogoutButton.tsx

"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="flex items-center space-x-2 rounded-md border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-200"
    >
      <LogOut size={16} />

      <span>Disconnect</span>
    </button>
  );
}