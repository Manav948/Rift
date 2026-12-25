"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import TypographyPanel from "@/components/TypographyPanel";

const steps = [
    {
        title: "Choose your photo",
        description: "Select any photo from your Android gallery.",
        image: "/before-1.jpg",
        imageAlt: "A photo selected for a depth wallpaper",
    },
    {
        title: "Build your depth",
        description: "Let on-device AI isolate your subject. Customize the Liquid Glass clock, gradients, text, and stickers.",
        image: "/feature.png",
        imageAlt: "Wallpaper customization controls",
    },
    {
        title: "Make it yours",
        description: "Preview your creation and apply it to your Home Screen, Lock Screen, or both.",
        image: "/after-1.jpg",
        imageAlt: "A finished depth wallpaper preview",
    },
];

export default function HowItWorks() {
    const sectionRef = useRef<HTMLElement>(null);
    const [visibleCards, setVisibleCards] = useState<number[]>([]);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const cardIndex = Number((entry.target as HTMLElement).dataset.cardIndex);
                    setVisibleCards((current) => current.includes(cardIndex) ? current : [...current, cardIndex]);
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.3 },
        );

        section.querySelectorAll<HTMLElement>("[data-card-index]").forEach((card) => observer.observe(card));
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} id="how-it-works" className="bg-black px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 max-w-md sm:mb-10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-white">
                        Create something different
                    </p>
                    <h2 className="mt-2.5 text-[2rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[2.6rem]">
                        From photo to
                        <br />
                        depth. In moments.
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)_1px_minmax(0,1fr)] md:gap-4">
                    {steps.map(({ title, description, image, imageAlt }, index) => (
                        <article data-card-index={index} key={title} className={`group relative isolate min-h-[420px] overflow-hidden rounded-[18px] bg-black sm:min-h-[500px] ${index === 0 ? "md:col-start-1" : index === 1 ? "md:col-start-3" : "md:col-start-5"}`}>
                            {index === 1 ? (
                                <div className="absolute inset-0 z-0 flex items-center justify-center p-4 pb-24 transition-transform duration-700 group-hover:scale-[1.03]">
                                    <TypographyPanel tilted className="max-w-[310px]" />
                                </div>
                            ) : (
                                <Image
                                    src={image}
                                    alt={imageAlt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="z-0 object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                                />
                            )}
                            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black" aria-hidden="true" />
                            <div
                                className={`absolute inset-x-0 bottom-0 z-20 p-5 transition-[transform,opacity] duration-500 ease-out sm:p-6 motion-reduce:translate-y-0 motion-reduce:opacity-100 ${visibleCards.includes(index) ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} group-hover:!delay-0 group-hover:translate-y-3 group-hover:opacity-0`}
                            >
                                <h3 className="text-[clamp(1.7rem,3vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.035em]">{title}</h3>
                                <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-white/85 sm:text-base">{description}</p>
                            </div>
                        </article>
                    ))}
                    <div className="row-start-2 hidden h-4/5 self-center bg-white/25 md:row-start-1 md:col-start-2 md:block" aria-hidden="true" />
                    <div className="row-start-3 hidden h-4/5 self-center bg-white/25 md:row-start-1 md:col-start-4 md:block" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
