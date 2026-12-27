"use client";

import { useState } from "react";
import { Heart, Pencil, RotateCcw, RotateCw } from "lucide-react";

const tabs = ["Typography", "Effects", "Transform"] as const;
const filters = ["All", "Favorites", "Tall Font", "Multi-Style", "Modern & Clean"] as const;
const clockStyles = ["1230", "12:30", "12.30", "12/30", "12 30"] as const;

type FontCard = {
  id: string;
  labelClass: string;
  text: string;
};

const fontCards: FontCard[] = [
  { id: "bold", labelClass: "font-sans font-extrabold tracking-tight text-[#ffe047]", text: "12:30" },
  { id: "serif", labelClass: "font-serif font-bold tracking-[0.02em] text-white", text: "12:30" },
  { id: "clean", labelClass: "font-sans font-bold tracking-[0.01em] text-white", text: "12:30" },
];

type TypographyPanelProps = {
  className?: string;
  tilted?: boolean;
};

export default function TypographyPanel({
  className = "",
  tilted = false,
}: TypographyPanelProps) {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Typography");
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [activeFont, setActiveFont] = useState<string>("bold");
  const [activeStyle, setActiveStyle] = useState<(typeof clockStyles)[number]>("12:30");
  const [gradientOn, setGradientOn] = useState(false);

  const handleReset = () => {
    setActiveTab("Typography");
    setActiveFilter("All");
    setActiveFont("bold");
    setActiveStyle("12:30");
    setGradientOn(false);
  };

  return (
    <div
      className={`relative w-full max-w-[330px] select-none overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-b from-[#17181a] via-[#101113] to-[#0c0d0e] p-3 text-white shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)] ${tilted ? "sm:-rotate-[2.5deg]" : ""} ${className}`.trim()}
    >
      {/* Top subtle glare highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      {/* Row 1: Tabs + Reset */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-0.5 overflow-hidden">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10px] font-semibold leading-none transition-all duration-200 ${
                  isActive
                    ? "border border-white/20 bg-gradient-to-b from-[#343538] to-[#232427] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                    : "border border-transparent text-white/70 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset clock controls"
          className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.09]"
        >
          <RotateCw className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Row 2: Filter Pills */}
      <div className="mt-2.5 flex items-center gap-1.5 overflow-hidden">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          if (filter === "Favorites") {
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-label="Filter favorite fonts"
                className={`flex h-6 shrink-0 cursor-pointer items-center justify-center rounded-full border px-2.5 transition-colors ${
                  isActive
                    ? "border-rose-400/50 bg-rose-500/20"
                    : "border-white/15 bg-white/[0.03] hover:border-white/30"
                }`}
              >
                <Heart className="size-2.5 fill-[#ff4d5a] text-[#ff4d5a]" aria-hidden="true" />
              </button>
            );
          }

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`h-6 shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-2.5 text-[9.5px] font-medium leading-none transition-colors ${
                isActive
                  ? "border-[#facc15]/55 bg-gradient-to-b from-[#d89d00] to-[#7c5300] font-semibold text-[#ffe87a] shadow-[inset_0_1px_0_rgba(255,235,140,0.35)]"
                  : "border-white/15 bg-white/[0.03] text-white/80 hover:border-white/30 hover:text-white"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Row 3: Font Preview Cards */}
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {fontCards.map((card) => {
          const isActive = activeFont === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveFont(card.id)}
              className={`relative flex h-[54px] cursor-pointer items-center justify-center overflow-hidden rounded-[12px] border px-1.5 transition-all duration-200 ${
                isActive
                  ? "border-[#facc15]/60 bg-gradient-to-br from-[#c99600] via-[#916400] to-[#5e3f00] shadow-[0_6px_18px_rgba(202,138,4,0.28),inset_0_1px_0_rgba(255,232,120,0.35)]"
                  : "border-white/15 bg-gradient-to-b from-[#17171a] to-[#0d0d0f] hover:border-white/30"
              }`}
            >
              <Heart
                aria-hidden="true"
                className={`absolute right-1.5 top-1.5 size-2.5 ${
                  isActive ? "text-[#ffe87a]/70" : "text-white/45"
                }`}
              />
              <span className={`whitespace-nowrap text-[14px] leading-none tabular-nums ${card.labelClass}`}>
                {card.text}
              </span>
            </button>
          );
        })}
      </div>

      {/* Row 4: Font Color */}
      <div className="mt-3.5 flex items-center justify-between gap-2">
        <span className="whitespace-nowrap text-[10.5px] font-semibold text-white">
          Font Color
        </span>
        <div className="flex items-center gap-2">
          <span
            aria-label="Current font color white"
            className="size-4.5 rounded-full bg-white ring-1 ring-white/35 ring-offset-2 ring-offset-[#101113]"
          />
          <button
            type="button"
            className="inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-2.5 text-[9.5px] font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
          >
            <Pencil className="size-2.5" aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            aria-label="Reset font color"
            className="flex size-5.5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:text-white"
          >
            <RotateCcw className="size-2.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Row 5: Clock Gradient Toggle */}
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="whitespace-nowrap text-[10.5px] font-semibold leading-tight text-white">
            Clock Gradient
          </p>
          <p className="mt-0.5 truncate text-[8.5px] text-white/45">
            Blend two colors across the clock
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={gradientOn}
          aria-label="Toggle clock gradient"
          onClick={() => setGradientOn((prev) => !prev)}
          className={`relative flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-200 ${
            gradientOn
              ? "border-[#facc15]/50 bg-[#b38200]"
              : "border-white/15 bg-[#2a2b2f]"
          }`}
        >
          <span
            className={`size-3.5 rounded-full bg-white shadow transition-transform duration-200 ease-out ${
              gradientOn ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Row 6: Clock Style */}
      <div className="mt-3 border-t border-white/[0.08] pt-2.5">
        <div className="flex items-center justify-between">
          <span className="whitespace-nowrap text-[10.5px] font-semibold text-white">
            Clock Style
          </span>
          <button
            type="button"
            onClick={() => setActiveStyle("12:30")}
            aria-label="Reset clock style"
            className="flex size-5.5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:text-white"
          >
            <RotateCcw className="size-2.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-2 grid grid-cols-5 gap-1">
          {clockStyles.map((style) => {
            const isActive = activeStyle === style;
            return (
              <button
                key={style}
                type="button"
                onClick={() => setActiveStyle(style)}
                className={`flex h-6 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-1 text-[8.5px] font-semibold leading-none tabular-nums transition-colors ${
                  isActive
                    ? "border-[#facc15]/55 bg-gradient-to-b from-[#c99600] to-[#714c00] text-[#ffe87a] shadow-[inset_0_1px_0_rgba(255,232,120,0.3)]"
                    : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white"
                }`}
              >
                {style}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
