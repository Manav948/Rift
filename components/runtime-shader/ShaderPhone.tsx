"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import PixelSwap from "@/components/PixelSwap";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ShaderPhone() {
    const stageRef = useRef<HTMLDivElement>(null);
    const phoneRef = useRef<HTMLDivElement>(null);
    const [showAfter, setShowAfter] = useState(false);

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
        const interval = window.setInterval(() => {
            setShowAfter((current) => !current);
        }, 3600);

        return () => window.clearInterval(interval);
    }, []);

    return (
        <div ref={stageRef} className="relative w-fit">
            <div ref={phoneRef} className="relative aspect-[9/17] w-[240px] opacity-0 overflow-hidden rounded-[40px] border-[7px] border-[#292a31] bg-[#101116] shadow-[0_28px_80px_rgba(0,0,0,0.6)] sm:w-[270px] lg:w-[320px]">
            <PixelSwap
                firstContent={
                    <Image
                        src="/before-1.jpg"
                        alt="Before: selected photo"
                        fill
                        sizes="(max-width: 768px) 240px, (max-width: 1024px) 270px, 320px"
                        className="object-cover"
                    />
                }
                secondContent={
                    <Image
                        src="/after-1.jpg"
                        alt="After: depth wallpaper preview"
                        fill
                        sizes="(max-width: 768px) 240px, (max-width: 1024px) 270px, 320px"
                        className="object-cover"
                    />
                }
                active={showAfter}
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
            <div className="pointer-events-none absolute inset-[7px] rounded-[32px] bg-gradient-to-b from-black/35 via-transparent to-black/45" />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[3.5%] z-10 h-4 w-[34%] -translate-x-1/2 rounded-full bg-black shadow-inner sm:h-[18px]" />
            <div className="pointer-events-none absolute inset-x-0 top-[17%] z-10 text-center">
                <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-white/90">Mon · Dec 20</p>
                <p className="mt-1 text-[48px] font-medium leading-none tracking-[-0.07em] text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">09:41</p>
            </div>
            </div>
        </div>
    );
}