import ComparisonSlider from "@/components/comparison/ComparisonSlider";

const features = [
    { number: "01", title: "Original photograph", description: "Start with any portrait, architecture, or landscape shot straight from your gallery." },
    { number: "02", title: "AI-isolated foreground", description: "On-device ML Kit segmentation separates the subject and lets you refine edges with a loupe brush." },
    { number: "03", title: "Custom clock placement", description: "Position the Liquid Glass clock behind the subject, or split hours and minutes across depth planes." },
    { number: "04", title: "Final depth wallpaper", description: "Preview it with optical refraction and apply to your Lock Screen, Home Screen, or both." },
];

export default function Comparison() {
    return (
        <section id="features" className="relative isolate overflow-hidden bg-[#070910] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28">
            <div className="pointer-events-none absolute -left-40 top-24 -z-10 size-[28rem] rounded-full bg-cyan-500/[0.07] blur-[120px]" />
            <div className="pointer-events-none absolute -right-48 bottom-0 -z-10 size-[30rem] rounded-full bg-violet-500/[0.07] blur-[130px]" />
            <div className="relative mx-auto max-w-6xl">
                <div className="max-w-2xl">
                    <h2 className="mt-3 text-3xl font-bold leading-[1.05] tracking-[-0.045em] text-white sm:text-4xl lg:text-[3.15rem]">Your gallery. Your imagination. Your wallpaper.</h2>
                    <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">Rift transforms ordinary photos into layered depth experiences with intelligent subject isolation and customizable visual effects.</p>
                </div>

                <div className="mt-9 grid items-center gap-7 lg:mt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
                    <ComparisonSlider beforeSrc="/before.jpeg" afterSrc="/after.jpeg" beforeAlt="Original space and Pikachu wallpaper image" afterAlt="Finished depth wallpaper preview with a glass depth clock" />
                    <ol className="comparison-timeline relative grid gap-2 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-1 lg:gap-3 before:absolute before:bottom-5 before:left-[15px] before:top-5 before:w-px before:bg-gradient-to-b before:from-cyan-400/10 before:via-cyan-300/50 before:to-violet-400/10 sm:before:hidden lg:before:block">
                        <span aria-hidden="true" className="comparison-timeline-glow pointer-events-none absolute left-[14px] top-0 z-0 hidden h-8 w-[3px] rounded-full bg-gradient-to-b from-transparent via-cyan-200 to-transparent shadow-[0_0_12px_3px_rgba(103,232,249,0.55)] lg:block" />
                        {features.map((feature) => (
                            <li key={feature.number} className="group relative flex items-start gap-4 rounded-xl py-4 pl-1 pr-2 sm:pl-0 lg:py-5 lg:pl-0">
                                <span className="relative z-10 mt-0.5 flex size-[30px] shrink-0 items-center justify-center rounded-full bg-[#070910] shadow-[0_0_20px_rgba(34,211,238,0.12)]">
                                    <span className="size-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(103,232,249,0.55)] transition duration-300 group-hover:scale-125 group-hover:shadow-[0_0_16px_4px_rgba(103,232,249,0.7)]" />
                                </span>
                                <div className="pt-0.5">
                                        <h3 className="text-base font-semibold tracking-[-0.015em] text-white lg:text-lg">{feature.title}</h3>
                                        <p className="mt-1.5 max-w-md text-sm leading-6 text-slate-300 lg:text-[15px] lg:leading-7">{feature.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
