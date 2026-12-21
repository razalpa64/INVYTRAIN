"use client";

import { ArrowUp } from "lucide-react";

export function ScrollTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-warm-ivory/85 transition-all duration-200 hover:border-burnt-orange hover:bg-burnt-orange hover:text-soft-white"
    >
      <span>Back to top</span>
      <ArrowUp
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
