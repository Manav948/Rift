"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import CountUp from "@/components/CountUp";

type DownloadsResponse = {
  total: number | null;
  latestTag: string | null;
};

export default function LiveDownloads() {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/downloads", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) return null;
        return response.json() as Promise<DownloadsResponse>;
      })
      .then((data) => {
        if (typeof data?.total === "number" && data.total > 0) {
          setTotal(data.total);
        }
      })
      .catch(() => {
        // Hide live badge if offline or rate-limited
      });

    return () => controller.abort();
  }, []);

  if (total === null) return null;

  return (
    <a
      href="/api/download"
      aria-label={`${total.toLocaleString()} total downloads — Download Rift`}
      className="group relative hidden h-9 shrink-0 items-center gap-2 overflow-hidden rounded-md border border-white/15 bg-black/80 px-2.5 text-xs no-underline backdrop-blur-md transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white sm:inline-flex"
    >
      {/* Subtle monochrome shimmer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
      />

      {/* Rolling count (white text -> flips smoothly to black text on hover) */}
      <span className="relative z-10 inline-flex items-center gap-1 font-semibold text-white transition-colors duration-300 group-hover:text-black">
        <Download className="size-3 shrink-0 opacity-75 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
        <CountUp
          to={total}
          from={0}
          mode="roll"
          easing="expo"
          duration={1.8}
          separator=","
          trigger="load"
          replayOnHover
          className="tabular-nums tracking-tight"
        />
      </span>

      <span className="relative z-10 hidden text-[11px] font-medium text-white/60 transition-colors duration-300 group-hover:text-black/70 lg:inline">
        downloads
      </span>
    </a>
  );
}

