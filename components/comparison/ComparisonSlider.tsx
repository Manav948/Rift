"use client";

import Image from "next/image";
import { useState } from "react";

type ComparisonSliderProps = {
    beforeSrc: string;
    afterSrc: string;
    beforeAlt: string;
    afterAlt: string;
};

export default function ComparisonSlider({ beforeSrc, afterSrc, beforeAlt, afterAlt }: ComparisonSliderProps) {
    const [position, setPosition] = useState(50);

    return (
        <div className="relative mx-auto aspect-square w-full max-w-[540px] overflow-hidden rounded-3xl bg-black shadow-[0_30px_90px_rgba(0,0,0,0.42)] ring-1 ring-white/[0.06]">
            <div className="absolute inset-y-[3%] left-1/2 aspect-[189/386] h-[94%] max-h-[490px] -translate-x-1/2 bg-transparent sm:aspect-[9/19] sm:rounded-[38px] sm:bg-black sm:p-[5px] sm:shadow-[0_18px_55px_rgba(0,0,0,0.55)] sm:ring-1 sm:ring-white/20">
                <div className="absolute inset-[2%_4%] overflow-hidden rounded-[12%] bg-black sm:relative sm:inset-auto sm:h-full sm:rounded-[33px]">
                    <Image src={afterSrc} alt={afterAlt} fill sizes="(max-width: 640px) 55vw, 300px" className="object-cover" />
                    <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} aria-hidden="true">
                        <Image src={beforeSrc} alt={beforeAlt} fill sizes="(max-width: 640px) 55vw, 300px" className="object-cover" />
                    </div>
                    <div className="pointer-events-none absolute bottom-0 top-0 w-px bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.8)]" style={{ left: `${position}%` }}>
                        <span className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-linear-to-br from-cyan-200 to-violet-300 text-sm font-bold text-[#090b12] shadow-[0_5px_25px_rgba(103,232,249,0.35)]">↔</span>
                    </div>
                </div>
                <Image
                    src="/frame.png"
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 639px) 55vw, 1px"
                    className="pointer-events-none absolute inset-0 z-20 object-fill sm:hidden"
                />
            </div>

            <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur sm:left-4 sm:top-4">Original photo</span>
            <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-cyan-200 backdrop-blur sm:right-4 sm:top-4">Rift depth wallpaper</span>

            <label className="absolute inset-0 cursor-ew-resize">
                <span className="sr-only">Slide to compare the original photo and wallpaper</span>
                <input type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" aria-label="Comparison slider position" />
            </label>
        </div>
    );
}
