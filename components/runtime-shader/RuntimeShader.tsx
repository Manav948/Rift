"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ShaderPhone from "@/components/runtime-shader/ShaderPhone";
import { Grid2X2, Layers2, Palette, ScanLine, Sparkles, Sun } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const shaderFeatures = [
    { label: "Optical refraction", Icon: Grid2X2 },
    { label: "Adaptive edge stroke", Icon: ScanLine },
    { label: "Glass shimmer", Icon: Sparkles },
    { label: "Shadows and glow", Icon: Sun },
    { label: "Gradient clock customization", Icon: Palette },
    { label: "Layered foreground subjects", Icon: Layers2 },
];

export default function RuntimeShader() {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const descriptionRef = useRef<HTMLParagraphElement>(null);
    const featuresRef = useRef<HTMLUListElement>(null);

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        if (headingRef.current) {
            gsap.fromTo(headingRef.current,
                { y: 40, autoAlpha: 0, filter: "blur(7px)" },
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
                { y: 24, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.7,
                    ease: "power2.out",
                    scrollTrigger: { trigger: descriptionRef.current, start: "top 86%", once: true },
                },
            );
        }

        if (featuresRef.current) {
            gsap.fromTo(featuresRef.current.querySelectorAll("li"),
                { y: 24, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.6,
                    stagger: 0.09,
                    ease: "power2.out",
                    scrollTrigger: { trigger: featuresRef.current, start: "top 88%", once: true },
                },
            );
        }
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="runtime-shader" className="overflow-hidden bg-black px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-14">
                    <div className="order-2 flex flex-col justify-center py-2 lg:order-2 lg:py-8">
                        <h2 ref={headingRef} className="mt-4 max-w-xl text-[clamp(3rem,6.6vw,5.75rem)] font-bold leading-[0.91] tracking-[-0.07em]">
                            Not just a clock.
                            <span className="mt-1 block text-white/55">A layer of light.</span>
                        </h2>
                        <p ref={descriptionRef} className="mt-6 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                            Rift brings depth, refraction, and glass-inspired visual effects to your Android lock screen.
                        </p>

                        <ul ref={featuresRef} className="mt-9 grid grid-cols-1 gap-x-7 sm:grid-cols-2">
                            {shaderFeatures.map(({ label, Icon }, index) => (
                                <li key={label} className="flex min-h-[58px] items-center gap-3 border-t border-white/15 py-3">
                                    <span className="w-5 shrink-0 text-[10px] font-medium tabular-nums text-white/40">0{index + 1}</span>
                                    <Icon aria-hidden="true" className="size-4 shrink-0 text-white" strokeWidth={1.8} />
                                    <span className="text-[12px] font-medium text-white/90 sm:text-[13px]">{label}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative order-1 isolate flex min-h-[470px] items-center justify-center overflow-hidden bg-[#0b0b0d] sm:min-h-[560px] lg:order-1 lg:min-h-[640px]">
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.07),transparent_68%)]" aria-hidden="true" />
                        <div className="relative z-10 py-12">
                            <ShaderPhone />
                        </div>
                        <div className="absolute right-4 bottom-5 z-20 hidden max-w-[145px] -rotate-3 bg-white px-3 py-2.5 text-black shadow-xl sm:block sm:right-6 sm:bottom-7 sm:px-4 sm:py-3">
                            <p className="m-0 text-[9px] font-bold uppercase tracking-[0.1em]">Depth, in motion</p>
                            <p className="mt-1 mb-0 text-[9px] leading-relaxed text-black/60">Light reacts to every layer.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
