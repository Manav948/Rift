"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Stack from "@/components/Stack";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const showcases = [
    {
        image: "/1.jpeg",
        alt: "Architectural depth wallpaper setup",
        href: "#community",
    },
    {
        image: "/2.jpeg",
        alt: "Dark sports car wallpaper inspiration",
        href: "#community",
    },
    {
        image: "/3.jpeg",
        alt: "Fern wallpaper with layered detail",
        href: "#community",
    },
];

function CommunityCard({ item }: { item: (typeof showcases)[number] }) {
    return (
        <a
            data-community-card
            className="group block min-w-0 overflow-hidden rounded-[17px] border border-[#27262d] bg-[#17171d] p-[9px] transition duration-200 hover:-translate-y-[3px] hover:border-[#494751]"
            href={item.href}
            aria-label={item.alt}
        >
            <div className="relative aspect-[.65] overflow-hidden rounded-xl bg-[#101116]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" src={item.image} alt={item.alt} />
            </div>
        </a>
    );
}

export default function Community() {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        const section = sectionRef.current;
        if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const heading = section.querySelector<HTMLElement>("[data-community-heading]");
        const description = section.querySelector<HTMLElement>("[data-community-description]");

        if (heading) {
            gsap.fromTo(heading,
                { y: 36, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.75,
                    ease: "power3.out",
                    scrollTrigger: { trigger: heading, start: "top 86%", once: true },
                },
            );
        }

        if (description) {
            gsap.fromTo(description,
                { y: 22, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.65,
                    ease: "power2.out",
                    scrollTrigger: { trigger: description, start: "top 88%", once: true },
                },
            );
        }

        section.querySelectorAll<HTMLElement>("[data-community-card]").forEach((card) => {
            gsap.fromTo(card,
                { y: 44, autoAlpha: 0, scale: 0.98 },
                {
                    y: 0,
                    autoAlpha: 1,
                    scale: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: { trigger: card, start: "top 88%", once: true },
                },
            );
        });
    }, { scope: sectionRef });

    const mobileStackCards = showcases.map((item) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            key={item.image}
            src={item.image}
            alt={item.alt}
            draggable={false}
            className="h-full w-full object-cover"
        />
    ));

    return (
        <section ref={sectionRef} id="community" className="overflow-hidden bg-[#08080b] px-1 pt-10 pb-[26px] text-[#f7f7fa] md:px-3 max-[560px]:px-4 max-[560px]:pt-9 max-[560px]:pb-10">
            <div className="mx-auto w-full max-w-[1120px]">
                <div className="mb-[26px] flex items-end justify-between gap-6 max-[560px]:flex-col max-[560px]:items-start max-[560px]:gap-4">
                    <div>
                        <h2 data-community-heading className="m-0 text-[clamp(27px,3.2vw,38px)] leading-[1.1] font-bold tracking-[-.045em]">Your screen. Your identity.</h2>
                        <p data-community-description className="mt-[7px] mb-0 text-[13px] leading-[1.5] text-[#a4a2b2]">
                            Join the community, explore creative setups, share your wallpapers, and<br className="max-[560px]:hidden" />
                            discover what others are building with Rift.
                        </p>
                    </div>
                </div>

                {/* Desktop / Laptop 3-column grid */}
                <div className="grid grid-cols-3 gap-[14px] max-[560px]:hidden">
                    {showcases.map((item) => <CommunityCard key={item.image} item={item} />)}
                </div>

                {/* Mobile interactive Stack animation */}
                <div className="hidden max-[560px]:block">
                    <div className="mx-auto aspect-[.65] w-[min(82vw,290px)] py-2">
                        <Stack
                            cards={mobileStackCards}
                            layout="fan"
                            visible={3}
                            spread={0.45}
                            depth={0.5}
                            radius={18}
                            frame={8}
                            frameColor="#17171d"
                            shadow={true}
                            sendToBackOnClick={true}
                            autoplay={true}
                            autoplayDelay={3500}
                            pauseOnHover={true}
                        />
                    </div>
                    <p className="mt-4 text-center text-[11px] font-medium tracking-wide text-[#a4a2b2]/80">
                        Swipe or tap to explore setups
                    </p>
                </div>
            </div>
        </section>
    );
}
