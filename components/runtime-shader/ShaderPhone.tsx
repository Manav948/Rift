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

        let revealed = false;
        const reveal = () => {
            if (revealed) return;
            revealed = true;
            gsap.to(phone, {
                yPercent: 0,
                autoAlpha: 1,
                duration: 1.2,
                ease: "power3.out",
                clearProps: "visibility",
            });
        };

        gsap.set(phone, { yPercent: 115, autoAlpha: 0 });
        ScrollTrigger.create({
            trigger: stage,
            start: "top 82%",
            once: true,
            onEnter: reveal,
            onRefresh: (self) => {
                if (self.progress > 0) reveal();
            },
        });
        ScrollTrigger.refresh();
        ScrollTrigger.update();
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
            <div ref={phoneRef} className="relative aspect-[9/17] w-[240px] opacity-0 overflow-hidden rounded-[40px] border-[7px] border-[#292a31] bg-[#101116] shadow-[0_28px_80px_rgba(0,0,0,0.6)] sm:w-[270px] lg:w-[320px]">
            <PixelSwap
                firstContent={
                    <Image
                        src={wallpaperFrames[swap.front]}
                        alt="Rift depth wallpaper preview"
                        fill
                        sizes="(max-width: 768px) 240px, (max-width: 1024px) 270px, 320px"
                        className="object-cover"
                    />
                }
                secondContent={
                    <Image
                        src={wallpaperFrames[swap.back]}
                        alt="Another Rift depth wallpaper preview"
                        fill
                        sizes="(max-width: 768px) 240px, (max-width: 1024px) 270px, 320px"
                        className="object-cover"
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
                aspectRatio="9 / 17"
                className="absolute inset-[7px] h-auto w-auto rounded-[32px]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[3.5%] z-10 h-4 w-[34%] -translate-x-1/2 rounded-full bg-black shadow-inner sm:h-[18px]" />
            </div>
        </div>
    );
}
