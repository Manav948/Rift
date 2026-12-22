"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
    useEffect(() => {
        const lenis = new Lenis({
            autoRaf: false,
            anchors: true,
            lerp: 0.085,
            respectReducedMotion: true,
        });
        const updateLenis = (time: number) => lenis.raf(time * 1000);

        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);
        ScrollTrigger.refresh();

        return () => {
            gsap.ticker.remove(updateLenis);
            lenis.off("scroll", ScrollTrigger.update);
            lenis.destroy();
        };
    }, []);

    return null;
}
