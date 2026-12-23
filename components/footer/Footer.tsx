"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const linkGroups = [
    { title: "Explore", links: [{ label: "Home", href: "#home" }, { label: "Features", href: "#features" }, { label: "Community", href: "#community" }, { label: "Questions", href: "#faq" }] },
    { title: "Project", links: [{ label: "Download Rift", href: "https://github.com/dipesht16/Rift/releases" }, { label: "GitHub source", href: "https://github.com/dipesht16/Rift" }, { label: "Privacy", href: "#privacy" }, { label: "Contact", href: "mailto:hello@rift.app" }] },
];
const wordmark = ["R", "i", "f", "t"];

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const markLettersRef = useRef<HTMLSpanElement[]>([]);

    useGSAP(() => {
        const letters = markLettersRef.current.filter(Boolean);
        const footer = footerRef.current;
        if (!footer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        footer.querySelectorAll<HTMLElement>("[data-footer-reveal]").forEach((element) => {
            gsap.fromTo(element,
                { y: 26, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: window.innerWidth < 640 ? 0.4 : 0.65,
                    ease: "power3.out",
                    scrollTrigger: { trigger: element, start: "top 92%", once: true },
                },
            );
        });

        if (letters.length === 0) return;

        gsap.fromTo(letters,
            { autoAlpha: 0, y: 130, scale: 0.65, rotateX: -75, filter: "blur(12px)" },
            {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
                filter: "blur(0px)",
                duration: window.innerWidth < 640 ? 0.5 : 0.9,
                stagger: window.innerWidth < 640 ? 0.06 : 0.16,
                ease: "back.out(1.5)",
                scrollTrigger: { trigger: footerRef.current, start: "top 78%", once: true },
            },
        );
    }, { scope: footerRef });

    return (
        <footer ref={footerRef} className="overflow-hidden bg-black text-white">
            <div className="grid min-h-[460px] grid-cols-1 lg:grid-cols-2">
                <div className="flex items-center px-6 py-16 sm:px-10 lg:px-14 xl:px-20">
                    <div className="grid w-full max-w-[610px] grid-cols-2 gap-x-10 gap-y-14 sm:gap-x-16">
                        {linkGroups.map((group) => (
                            <div key={group.title}>
                                <h2 data-footer-reveal className="mb-4 text-2xl font-medium tracking-[-.045em] sm:text-[30px]">{group.title}</h2>
                                <ul className="m-0 list-none space-y-1.5 p-0">
                                    {group.links.map((link) => <li key={link.label}><a data-footer-reveal className="inline-block text-sm text-white/75 no-underline transition-colors hover:text-[#ffd500] sm:text-base" href={link.href}>{link.label}</a></li>)}
                                </ul>
                            </div>
                        ))}
                        <div className="col-span-2">
                            <h2 data-footer-reveal className="mb-3 text-2xl font-medium tracking-[-.045em] sm:text-[30px]">Get in touch</h2>
                            <a data-footer-reveal className="inline-block text-sm text-white/75 no-underline transition-colors hover:text-[#ffd500] sm:text-base" href="mailto:hello@rift.app">hello@rift.app</a>
                            <p data-footer-reveal className="mt-1 mb-0 text-sm text-white/55 sm:text-base">Built for people who make their screen their own.</p>
                        </div>
                    </div>
                </div>

                <div className="relative min-h-[320px] overflow-hidden bg-[#181a18] lg:min-h-[460px]">
                    <Image src="/after-1.jpg" alt="A layered wallpaper artwork from the Rift collection" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover object-center" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" aria-hidden="true" />
                    <div data-footer-reveal className="absolute top-5 left-5 w-[min(62%,250px)] -rotate-2 bg-[#f5f3e9] p-4 text-[#20201d] shadow-[0_18px_50px_rgba(0,0,0,0.3)] sm:top-12 sm:left-12 sm:w-[min(54%,230px)] sm:-rotate-3 sm:p-6">
                        <p className="m-0 flex items-start justify-between gap-3 text-[9px] font-semibold tracking-[.08em] uppercase sm:text-[10px]"><span>A note from<br />Rift</span><span className="normal-case tracking-normal">Your screen, your story.</span></p>
                        <div className="mt-7 space-y-3 sm:mt-9"><span className="block h-px bg-[#20201d]/35" /><span className="block h-px bg-[#20201d]/35" /><span className="block h-px bg-[#20201d]/35" /><span className="block h-px bg-[#20201d]/35" /></div>
                        <p className="mt-7 mb-0 flex justify-between text-[8px] font-medium tracking-wide sm:mt-9 sm:text-[9px]"><span>MAKE IT YOURS</span><span>RIFT ↗</span></p>
                    </div>
                </div>
            </div>

            <div className="relative flex min-h-[250px] items-end overflow-hidden bg-white px-6 pt-12 pb-7 text-black sm:min-h-[320px] sm:px-10 sm:pb-9 lg:min-h-[360px] lg:px-14">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#d9d9d9] to-transparent" aria-hidden="true" />
                <span className="pointer-events-none absolute top-[8%] left-[7%] h-4 w-8 -rotate-[22deg] bg-black sm:top-[20%] sm:left-[10%] sm:h-7 sm:w-14" aria-hidden="true" />
                <span className="pointer-events-none absolute top-[6%] left-[25%] h-4 w-8 rotate-[4deg] bg-black sm:top-[12%] sm:left-[20%] sm:h-7 sm:w-14" aria-hidden="true" />
                <span className="pointer-events-none absolute top-[20%] left-[5%] h-6 w-9 rotate-[-18deg] bg-black sm:top-[30%] sm:left-[28%] sm:h-11 sm:w-[68px]" aria-hidden="true" />
                <span className="pointer-events-none absolute top-[36%] left-[2%] h-4 w-7 rotate-[-48deg] bg-black sm:top-[42%] sm:left-[3%] sm:h-7 sm:w-12" aria-hidden="true" />
                <span className="pointer-events-none absolute top-[8%] right-[8%] h-3 w-7 rotate-[34deg] bg-black sm:top-[17%] sm:right-[15%] sm:h-6 sm:w-12" aria-hidden="true" />
                <span className="pointer-events-none absolute top-[25%] right-[3%] h-4 w-7 rotate-[25deg] bg-black sm:hidden" aria-hidden="true" />
                <span className="pointer-events-none absolute bottom-[9%] left-[8%] h-4 w-7 rotate-[18deg] bg-black sm:hidden" aria-hidden="true" />
                <span className="pointer-events-none absolute bottom-[12%] right-[9%] h-5 w-8 -rotate-[22deg] bg-black sm:hidden" aria-hidden="true" />
                <p data-footer-reveal className="absolute bottom-7 left-6 m-0 text-[10px] font-medium tracking-[.12em] text-black/55 uppercase sm:left-10 sm:text-xs lg:left-14">Make space for your own style</p>
                <div className="pointer-events-none absolute right-[5%] bottom-[36%] hidden h-6 w-9 rotate-[18deg] bg-black sm:block sm:right-[22%] sm:bottom-[14%] sm:h-11 sm:w-[68px]" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 flex justify-center overflow-hidden">
                    <span aria-label="Rift" className="flex items-end text-[clamp(96px,24vw,320px)] leading-[.82] font-black tracking-[.015em] sm:text-[clamp(110px,27vw,320px)] sm:leading-[.72]">
                        {wordmark.map((letter, index) => <span key={letter} ref={(element) => { if (element) markLettersRef.current[index] = element; }} aria-hidden="true" className="inline-block origin-bottom">{letter}</span>)}
                    </span>
                </div>
            </div>
        </footer>
    );
}
