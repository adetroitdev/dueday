"use client";

import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store";

export function Toast() {
  const { toast } = useStore();
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
    >
      {toast && (
        <p className="flex items-center gap-2 bg-ink text-white px-4 h-11 rounded-lg shadow-lg text-sm font-medium">
          <CheckCircle2 className="size-4 text-[#7fd1a6]" aria-hidden />
          {toast}
        </p>
      )}
    </div>
  );
}
