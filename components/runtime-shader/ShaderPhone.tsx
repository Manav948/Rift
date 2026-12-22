"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import PixelSwap from "@/components/PixelSwap";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const wallpaperFrames = [
    "/1.jpeg",
    "/2.jpeg",
    "/3.jpeg",
    "/one.jpeg",
    "/two.jpeg",
    "/after.jpeg",
];

export default function ShaderPhone() {
    const stageRef = useRef<HTMLDivElement>(null);
    const phoneRef = useRef<HTMLDivElement>(null);
    const transitionTimer = useRef<number | null>(null);
    const [swap, setSwap] = useState({ front: 0, back: 1, active: false });

    useGSAP(() => {
        const stage = stageRef.current;
        const phone = phoneRef.current;
        if (!stage || !phone) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            gsap.set(phone, { yPercent: 0, autoAlpha: 1 });
            return;
        }

        gsap.fromTo(
            phone,
            { yPercent: 115, autoAlpha: 0 },
            {
                yPercent: 0,
                autoAlpha: 1,
                duration: 1.2,
                ease: "power3.out",
                clearProps: "visibility",
                scrollTrigger: {
                    trigger: stage,
                    start: "top 82%",
                    once: true,
                },
            },
        );
    }, { scope: stageRef });

    useEffect(() => {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            transitionTimer.current = window.setTimeout(() => {
                setSwap((current) => ({ ...current, active: true }));
            }, 3200);
        }

        return () => {
            if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
        };
    }, []);

    const advanceSwap = (showingBack: boolean) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);

        transitionTimer.current = window.setTimeout(() => {
            setSwap((current) => showingBack
                ? { front: (current.back + 1) % wallpaperFrames.length, back: current.back, active: false }
                : { front: current.front, back: (current.front + 1) % wallpaperFrames.length, active: true },
            );
        }, 3200);
    };

    return (
        <div ref={stageRef} className="relative w-fit">
            <div ref={phoneRef} className="relative aspect-[9/18] w-[250px] opacity-0 overflow-hidden rounded-[42px] border-[7px] border-[#292a31] bg-[#0b0c10] shadow-[0_28px_80px_rgba(0,0,0,0.65)] sm:w-[276px] lg:w-[304px]">
                <PixelSwap
                    firstContent={
                        <Image
                            src={wallpaperFrames[swap.front]}
                            alt="Rift depth wallpaper preview"
                            fill
                            sizes="(max-width: 640px) 250px, (max-width: 1024px) 276px, 304px"
                            className="object-cover object-center"
                        />
                    }
                    secondContent={
                        <Image
                            src={wallpaperFrames[swap.back]}
                            alt="Another Rift depth wallpaper preview"
                            fill
                            sizes="(max-width: 640px) 250px, (max-width: 1024px) 276px, 304px"
                            className="object-cover object-center"
                        />
                    }
                    active={swap.active}
                    onComplete={advanceSwap}
                    trigger="none"
                    pattern="diagonal"
                    pixelSize={30}
                    pixelRadius={12}
                    pixelScale={0.12}
                    duration={900}
                    pixelDuration={620}
                    aspectRatio="auto"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                    className="rounded-[35px]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[2.6%] z-10 h-[17px] w-[32%] -translate-x-1/2 rounded-full bg-black shadow-inner sm:h-[19px]" />
            </div>
        </div>
    );
}
