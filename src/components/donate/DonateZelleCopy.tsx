"use client";

import { useState } from "react";

export function DonateZelleCopy({ token }: { token: string }) {
  const [copied, setCopied] = useState(false);

  async function copyToken() {
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyToken}
      className="rounded-full border border-primary/20 px-5 py-2.5 text-sm font-semibold text-on-surface transition-colors hover:border-primary hover:text-primary"
    >
      {copied ? "Copied" : "Copy Zelle tag"}
    </button>
  );
}
