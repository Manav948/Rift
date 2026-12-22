import Button from "@/components/Button";
import ParticleRays from "@/components/ParticleRays";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#070910] px-6 text-white sm:px-10 lg:px-16">
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-90">
                <ParticleRays
                    color="#94a3b8"
                    particleColor="#8b5cf6"
                    angle={0}
                    spread={1}
                    particleCount={16500}
                    sparkle={1}
                    rippleStrength={1}
                    intro
                    intensity={1}
                    length={1}
                    originX={0.5}
                    rayCount={12}
                    particleSize={1}
                    speed={1}
                    hoverRadius={0.16}
                    rippleSpeed={1}
                    introDuration={1.6}
                    lightMode={false}
                />
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center pt-28 text-center sm:pt-32">
                <h1 className="font-sans text-4xl font-bold leading-[1.04] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                    <span className="block">Your Wallpapers.</span>
                    <span className="mt-1 block bg-linear-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent sm:mt-2">
                        A whole new dimension.
                    </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:mt-8 sm:text-lg sm:leading-8">
                    Turn any photo into a stunning depth wallpaper. Create custom Liquid Glass clocks, add layered stickers, and make your Android screen truly yours. Completely free, open-source, and built with privacy in mind.
                </p>

                <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
                    <Button label="Download APK" href="#hero-details" />
                    <a
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[15px] border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 motion-reduce:transition-none"
                        href="#hero-details"
                    >
                        Get on Obtainium <span className="text-slate-400" aria-hidden="true">↗</span>
                    </a>
                </div>

                <p
                    id="hero-details"
                    className="mt-10 text-center font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400 sm:mt-14 sm:text-xs sm:tracking-[0.2em]"
                >
                    <span className="text-cyan-300">10,0000+ downloads</span>
                    <span className="mx-2 text-slate-600">·</span>
                    Zero ads
                    <span className="mx-2 text-slate-600">·</span>
                    100% open source
                </p>

                <div className="relative mt-8 w-full max-w-[920px] sm:mt-12 lg:mt-14">
                    <div className="pointer-events-none absolute inset-x-[12%] top-[18%] -z-10 h-1/2 rounded-full bg-cyan-400/10 blur-[90px]" />
                    <Image
                        src="/screen.png"
                        alt="Three screens from the wallpaper customization app"
                        width={1600}
                        height={900}
                        priority
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 920px"
                        className="h-auto w-full object-contain drop-shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
                    />
                </div>
            </div>
        </section>
    );
}
