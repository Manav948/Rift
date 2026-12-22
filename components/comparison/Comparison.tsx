"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ComparisonSlider from "@/components/comparison/ComparisonSlider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const features = [
    { number: "01", title: "Original photograph", description: "Start with any portrait, architecture, or landscape shot straight from your gallery." },
    { number: "02", title: "AI-isolated foreground", description: "On-device ML Kit segmentation separates the subject and lets you refine edges with a loupe brush." },
    { number: "03", title: "Custom clock placement", description: "Position the Liquid Glass clock behind the subject, or split hours and minutes across depth planes." },
    { number: "04", title: "Final depth wallpaper", description: "Preview it with optical refraction and apply to your Lock Screen, Home Screen, or both." },
];

export default function Comparison() {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const descriptionRef = useRef<HTMLParagraphElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);
    const featuresRef = useRef<HTMLOListElement>(null);

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        if (headingRef.current) {
            gsap.fromTo(headingRef.current,
                { y: 44, autoAlpha: 0, filter: "blur(8px)" },
                {
                    y: 0,
                    autoAlpha: 1,
                    filter: "blur(0px)",
                    duration: 0.85,
                    ease: "power3.out",
                    scrollTrigger: { trigger: headingRef.current, start: "top 84%", once: true },
                },
            );
        }

        if (descriptionRef.current) {
            gsap.fromTo(descriptionRef.current,
                { y: 28, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.75,
                    delay: 0.12,
                    ease: "power2.out",
                    scrollTrigger: { trigger: descriptionRef.current, start: "top 88%", once: true },
                },
            );
        }

        if (sliderRef.current) {
            gsap.fromTo(sliderRef.current,
                { y: 52, scale: 0.96, autoAlpha: 0 },
                {
                    y: 0,
                    scale: 1,
                    autoAlpha: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sliderRef.current, start: "top 82%", once: true },
                },
            );
        }

        if (featuresRef.current) {
            const items = featuresRef.current.querySelectorAll("li");
            gsap.fromTo(items,
                { y: 24, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: { trigger: featuresRef.current, start: "top 84%", once: true },
                },
            );
        }
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="features" className="relative isolate overflow-hidden bg-[#070910] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28">
            <div className="pointer-events-none absolute -left-40 top-24 -z-10 size-112 rounded-full bg-cyan-500/[0.07] blur-[120px]" />
            <div className="pointer-events-none absolute -right-48 bottom-0 -z-10 size-120 rounded-full bg-violet-500/[0.07] blur-[130px]" />
            <div className="relative mx-auto max-w-6xl">
                <div className="max-w-2xl">
                    <h2 ref={headingRef} className="mt-3 text-3xl font-bold leading-[1.05] tracking-[-0.045em] text-white sm:text-4xl lg:text-[3.15rem]">Your gallery. Your imagination. Your wallpaper.</h2>
                    <p ref={descriptionRef} className="mt-4 max-w-xl text-sm leading-6 text-white sm:text-base sm:leading-7">Rift transforms ordinary photos into layered depth experiences with intelligent subject isolation and customizable visual effects.</p>
                </div>

                <div className="mt-9 grid items-center gap-7 lg:mt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
                    <div ref={sliderRef}>
                        <ComparisonSlider beforeSrc="/before.jpeg" afterSrc="/after.jpeg" beforeAlt="Original space and Pikachu wallpaper image" afterAlt="Finished depth wallpaper preview with a glass depth clock" />
                    </div>
                    <ol ref={featuresRef} className="comparison-timeline relative grid gap-2 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-1 lg:gap-3 before:absolute before:bottom-5 before:left-3.75 before:top-5 before:w-px before:bg-linear-to-b before:from-cyan-400/10 before:via-cyan-300/50 before:to-violet-400/10 sm:before:hidden lg:before:block">
                        <span aria-hidden="true" className="comparison-timeline-glow pointer-events-none absolute left-3.5 top-0 z-0 hidden h-8 w-0.75 rounded-full bg-linear-to-b from-transparent via-cyan-200 to-transparent shadow-[0_0_12px_3px_rgba(103,232,249,0.55)] lg:block" />
                        {features.map((feature) => (
                            <li key={feature.number} className="group relative flex items-start gap-4 rounded-xl py-4 pl-1 pr-2 sm:pl-0 lg:py-5 lg:pl-0">
                                <span className="relative z-10 mt-0.5 flex size-7.5 shrink-0 items-center justify-center rounded-full bg-[#070910] shadow-[0_0_20px_rgba(34,211,238,0.12)]">
                                    <span className="size-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(103,232,249,0.55)] transition duration-300 group-hover:scale-125 group-hover:shadow-[0_0_16px_4px_rgba(103,232,249,0.7)]" />
                                </span>
                                <div className="pt-0.5">
                                        <h3 className="text-base font-semibold tracking-[-0.015em] text-white lg:text-lg">{feature.title}</h3>
                                        <p className="mt-1.5 max-w-md text-sm leading-6 text-white lg:text-[15px] lg:leading-7">{feature.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
