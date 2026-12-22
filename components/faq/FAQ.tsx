"use client";

import { useState } from "react";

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
        <section id="faq" className="bg-[#08080b] px-5 py-16 text-[#f7f7fa] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto w-full max-w-[1120px]">
                <p className="mb-2 text-[10px] font-extrabold leading-[1.3] tracking-[.04em] text-[#ffd500] uppercase">Need to know</p>
                <h2 className="mb-7 text-[clamp(30px,4vw,42px)] font-bold leading-[1.08] tracking-[-.045em]">Questions, answered.</h2>
                <div className="grid gap-3">
                    {questions.map((item, index) => {
                        const isOpen = openIndex === index;
                        const answerId = `faq-answer-${index}`;

                        return (
                            <article key={item.question} className="overflow-hidden rounded-2xl border border-[#27262d] bg-[#17171d] transition-colors duration-200 hover:border-[#373640]">
                                <h3 className="m-0">
                                    <button
                                        type="button"
                                        className="flex min-h-[56px] w-full items-center justify-between gap-5 px-4 py-4 text-left text-[13px] font-semibold text-[#f7f7fa] sm:px-5"
                                        aria-expanded={isOpen}
                                        aria-controls={answerId}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                    >
                                        <span>{item.question}</span>
                                        <svg className={`h-4 w-4 flex-none text-[#ffd500] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </h3>
                                <div id={answerId} hidden={!isOpen}>
                                    <p className="m-0 px-4 pb-5 text-[12px] leading-[1.7] text-[#aaa8b6] sm:px-5 sm:pb-6 sm:text-[13px]">{item.answer}</p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
