import ShaderPhone from "@/components/runtime-shader/ShaderPhone";
import { Grid2X2, Layers2, Palette, ScanLine, Sparkles, Sun } from "lucide-react";

const shaderFeatures = [
    { label: "Optical refraction", Icon: Grid2X2 },
    { label: "Adaptive edge stroke", Icon: ScanLine },
    { label: "Glass shimmer", Icon: Sparkles },
    { label: "Shadows and glow", Icon: Sun },
    { label: "Gradient clock customization", Icon: Palette },
    { label: "Layered foreground subjects", Icon: Layers2 },
];

export default function RuntimeShader() {
    return (
        <section className="relative overflow-hidden bg-[#09090c] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute left-[18%] top-1/2 size-80 -translate-y-1/2 rounded-full bg-[#b78b10]/[0.08] blur-[100px]" />
            <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                <div className="order-1 flex justify-center md:justify-start md:pl-4 md:pr-8 lg:pr-12">
                    <ShaderPhone />
                </div>
                <div className="order-2 mx-auto max-w-2xl md:mx-0 md:pl-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#e8be4a]">AGSL runtime shader</p>
                    <h2 className="mt-2.5 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-[2.8rem]">
                        Not just a clock.
                        <br />
                        A layer of light.
                    </h2>
                    <p className="mt-4 max-w-xl text-[14px] leading-[1.65] text-[#a9adba]">
                        Rift brings depth, refraction, and glass-inspired visual effects to your Android lock screen.
                    </p>
                    <ul className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {shaderFeatures.map(({ label, Icon }) => (
                            <li key={label} className="flex min-h-11 items-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#15161b]/90 px-3.5 text-[12px] font-medium text-white/90">
                                <Icon aria-hidden="true" className="size-4 shrink-0 text-[#f2c94c]" strokeWidth={2} />
                                <span>{label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}