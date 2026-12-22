"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

const questions = [
  {
    question: "Does Rift Walls drain battery?",
    answer: "Rift Walls is not a video wallpaper. In default mode it redraws the clock once per minute and pauses when your screen is off or inside another app. Optional motion effects cap at approximately 12 FPS and automatically pause in Battery Saver.",
  },
  {
    question: "Why does Android or Play Protect warn during APK installation?",
    answer: "Android may show a warning when an app is installed outside Google Play. Rift Walls is open source; download the APK only from the official project release and review the source code if you want to verify it.",
  },
  {
    question: "Which Android versions are supported?",
    answer: "Rift Walls supports Android 8.0 and newer.",
  },
  {
    question: "Are my photos or stickers uploaded anywhere?",
    answer: "No. Your photos and custom stickers stay on your device and are processed locally.",
  },
  {
    question: "Can I apply wallpapers only to my Lock Screen?",
    answer: "Yes. You can choose the Lock Screen, Home Screen, or both when applying your wallpaper.",
  },
  {
    question: "How can I receive automatic updates?",
    answer: "Use Obtainium to track the project’s GitHub releases and get notified when a new version is available.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#08080b] px-5 py-20 text-[#f7f7fa] sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-balance text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.08] font-semibold tracking-[-.03em]">
            Questions, answered.
          </h2>
          <p className="max-w-xl text-balance text-sm text-[#aaa8b6] sm:text-base">
            Quick answers to the questions we get the most. Still need help? Check our installation guide or get help on{" "}
            <a href="#install" className="font-medium text-[#f7f7fa] underline-offset-4 hover:underline">
              the install section
            </a>
            .
          </p>
        </div>

        <div className="mt-12 px-1 sm:px-2">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article key={item.question} className={`overflow-hidden transition-colors duration-300 ${isOpen ? "rounded-2xl bg-[#111114]" : "bg-transparent"}`}>
                <h3>
                  <button
                    type="button"
                    className={`flex min-h-14 w-full items-center justify-between gap-5 px-4 py-4 text-left text-[13px] font-semibold text-[#f7f7fa] transition-colors duration-300 sm:px-5 sm:text-sm ${isOpen ? "bg-[#111114]" : "hover:bg-white/[0.03]"}`}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <svg className={`h-4 w-4 flex-none text-white transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={answerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-5 text-[12px] leading-[1.7] text-[#aaa8b6] sm:px-5 sm:pb-6 sm:text-[13px]">{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 rounded-2xl border border-dashed border-[#393741] bg-[#17171d]/70 p-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#111114]">
              <MessageCircle className="size-4" />
            </span>
            <div className="flex flex-col leading-tight">
              <p className="text-sm font-medium text-[#f7f7fa]">Still have a question?</p>
              <p className="text-xs text-[#aaa8b6]">Find help in the Rift Walls installation guide.</p>
            </div>
          </div>
          <a
            href="#install"
            className="inline-flex min-h-9 items-center justify-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-[#111114] transition hover:bg-[#e5e5e5]"
          >
            Get started
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
