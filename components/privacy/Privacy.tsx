import Link from "next/link";
import { ArrowRight, BatteryCharging, Cpu, EyeOff, ShieldCheck } from "lucide-react";

const principles = [
    {
        number: "01",
        title: "Battery friendly",
        description: "Default static mode redraws the clock once per minute. Motion effects are optional and intelligently paused in power-saving conditions.",
        Icon: BatteryCharging,
    },
    {
        number: "02",
        title: "100% local processing",
        description: "Your photos, AI cutouts, and custom stickers stay on your device.",
        Icon: Cpu,
    },
    {
        number: "03",
        title: "Zero tracking",
        description: "No accounts required. No tracking. No unnecessary data collection.",
        Icon: EyeOff,
    },
    {
        number: "04",
        title: "Open source",
        description: "Built openly under the GPL-3.0 license. Explore the source code and verify how Rift works.",
        Icon: ShieldCheck,
    },
];

export default function Privacy() {
    return (
        <section className="bg-[#09090c] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-6xl">
                <div className="mb-7 flex flex-col gap-5 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#e8be4a]">
                            Light on resources. Private by design.
                        </p>
                        <h2 className="mt-2 text-[1.8rem] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[2.35rem]">
                            Your creativity stays yours.
                        </h2>
                    </div>
                    <Link
                        href="https://github.com/Manav948/Rift-walls"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d5b600] px-3.5 py-2 text-[10px] font-semibold text-[#f2d317] transition-colors hover:bg-[#d5b600]/10"
                    >
                        Explore the Source Code
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {principles.map(({ number, title, description, Icon }) => (
                        <article key={number} className="rounded-2xl border border-white/[0.08] bg-[#0d0d11] p-5 sm:min-h-40 sm:p-6">
                            <div className="mb-4 flex items-center justify-between text-[#f2c94c]">
                                <span className="text-[9px] font-bold tracking-[0.08em]">{number}</span>
                                <Icon aria-hidden="true" className="size-4" strokeWidth={2.2} />
                            </div>
                            <h3 className="text-[12px] font-bold uppercase tracking-[-0.01em]">{title}</h3>
                            <p className="mt-2.5 text-[11px] leading-[1.55] text-[#a8abb5]">{description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}