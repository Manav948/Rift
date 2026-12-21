import Image from "next/image";

const middleCards = [
    {
        bannerClass: "bg-gradient-to-br from-[#ff5c38] via-[#fa5034] to-[#e93f2e]",
        bannerEyebrow: "built for battery life",
        bannerEyebrowClass: "text-white/80",
        bannerTitle: "Motion with zero drain",
        bannerTitleClass: "text-white",
        bannerSubtitle: "Smooth dynamic motion that pauses when idle or in battery saver.",
        bannerSubtitleClass: "text-white/75",
        watermark: "",
        showPhonePeek: false,
        pills: null,
        eyebrow: "03 · BATTERY-SAFE LIVE MOTION",
        title: "Motion without compromise.",
        description:
            "Enjoy subtle animated effects with intelligent power management. Default static mode redraws only once per minute, while the wallpaper pauses when the screen is off or battery saver is active.",
        footer: "Designed for low battery usage.",
    },
    {
        bannerClass: "bg-[#ffd500]",
        bannerEyebrow: "local & private",
        bannerEyebrowClass: "text-[#2c2500]/75",
        bannerTitle: "Custom depth stickers",
        bannerTitleClass: "text-[#111004]",
        bannerSubtitle: "Import PNG / WebP or create your own — right on your device.",
        bannerSubtitleClass: "text-[#2c2500]/75",
        watermark: "",
        showPhonePeek: true,
        phonePeekVariant: "center" as const,
        pills: null,
        eyebrow: "04 · CUSTOM DEPTH STICKERS",
        title: "Add another layer.",
        description:
            "Import transparent PNG and WebP stickers or create stickers from your own photos. Position them behind or in front of your wallpaper subject.",
        footer: "Your own visual elements.",
    },
    {
        bannerClass: "bg-gradient-to-br from-[#6d3bff] via-[#5e2ef2] to-[#4c22e0]",
        bannerEyebrow: "curated catalog",
        bannerEyebrowClass: "text-violet-100/80",
        bannerTitle: "Explore ready depth drops",
        bannerTitleClass: "text-white",
        bannerSubtitle: "",
        bannerSubtitleClass: "",
        watermark: "PRO",
        showPhonePeek: true,
        phonePeekVariant: "right" as const,
        pills: [
            { label: "Anime", className: "bg-[#c6f500] text-[#0c0e06]" },
            { label: "Minimalist", className: "bg-white text-[#14141b]" },
            { label: "Supercars & 3D", className: "bg-[#ff5a4f] text-white" },
        ],
        eyebrow: "05 · EXPLORE CURATED DROPS",
        title: "Find your next dimension.",
        description:
            "Discover a curated collection of ready-to-apply depth wallpapers, explore categories, and save your favorites.",
        footer: "Curated wallpaper collection.",
    },
];

export default function Features() {
    return (
        <section id="guides" className="bg-[#0b0c10] px-5 pb-20 pt-10 text-white sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
            <div className="mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="mb-8 max-w-xl sm:mb-10">
                    <h2 className="mt-2.5 text-[2rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[2.6rem] lg:text-[2.85rem]">
                        Every layer. Every
                        <br />
                        detail. Your control.
                    </h2>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {/* Card 01 — Split Horizontal (spans 2 columns on desktop) */}
                    <article className="group grid min-h-[420px] grid-cols-1 overflow-hidden rounded-[18px] bg-[#15161b] sm:grid-cols-[0.95fr_1.05fr] md:col-span-2">
                        {/* Left Dark Panel */}
                        <div className="flex flex-col justify-between bg-[#15161b] p-6 sm:p-7">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#e8be4a]">
                                    01 · 3D Liquid Glass Clocks
                                </p>
                                <h3 className="mt-3 max-w-[16rem] text-[22px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[24px]">
                                    Time, with another dimension.
                                </h3>
                                <p className="mt-3 max-w-[19rem] text-[13px] leading-[1.58] text-[#9fa4b0]">
                                    Experience realistic Liquid Glass clocks with optical refraction,
                                    atmospheric depth, adaptive edges, shadows, glow, and subtle
                                    shimmer.
                                </p>
                            </div>
                            <p className="mt-8 text-[11px] font-semibold text-[#e8be4a]">
                                Powered by Android 13+ AGSL.
                            </p>
                        </div>

                        {/* Right Lime Visual Panel */}
                        <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#c7f500] px-6 pt-6 sm:px-7 sm:pt-7">
                            {/* Subtle Background Watermark */}
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-6 top-16 select-none text-[120px] font-black leading-none tracking-[-0.08em] text-[#0b0d05]/[0.05] sm:text-[148px]"
                            >
                                3D
                            </span>

                            <div className="relative z-10">
                                <p className="text-[11px] font-semibold text-[#232b00]/75">
                                    Liquid glass that bends light
                                </p>
                                <h4 className="mt-2 max-w-[14.5rem] text-[28px] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0c0e06] sm:text-[31px]">
                                    3D depth right behind your photo
                                </h4>
                                <p className="mt-2.5 max-w-[15rem] text-[11px] leading-[1.4] text-[#232b00]/70">
                                    Real AGSL optical refraction — crisp on every lock screen.
                                </p>
                            </div>

                            {/* Tilted Phone Mockup + Burst Rays */}
                            <div className="relative z-10 mx-auto -mb-3 mt-5 w-[190px] sm:w-[214px]">
                                {/* Comic Burst Rays */}
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 44 44"
                                    fill="none"
                                    className="pointer-events-none absolute -left-8 top-4 z-20 size-9 text-[#0c0e06]"
                                >
                                    <path
                                        d="M22 4L25 14M6 16L17 21M9 33L19 28"
                                        stroke="currentColor"
                                        strokeWidth="3.2"
                                        strokeLinecap="round"
                                    />
                                </svg>

                                <div className="relative aspect-[9/19] w-full origin-bottom -rotate-[6deg] translate-y-2 overflow-hidden rounded-[26px] border-[5px] border-[#0c0e0f] bg-black shadow-[0_22px_45px_rgba(0,0,0,0.42)] transition-transform duration-500 ease-out group-hover:-rotate-[4deg] group-hover:translate-y-0">
                                    {/* Tiny close icon matching reference */}
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute right-2.5 top-2.5 z-10 flex size-5 items-center justify-center rounded-full bg-black/35 text-[11px] font-medium text-white/90 backdrop-blur-sm"
                                    >
                                        ×
                                    </span>
                                    <Image
                                        src="/feature-depth-1.jpg"
                                        alt="3D Liquid Glass clock reading 11:02 behind a floating figure in glowing clouds"
                                        fill
                                        sizes="(max-width: 640px) 190px, 214px"
                                        className="object-cover object-center"
                                    />
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* Card 02 — Top Blue Banner + Dark Bottom (right column on Row 1) */}
                    <article className="group flex flex-col overflow-hidden rounded-[18px] bg-[#15161b]">
                        {/* Top Blue Banner */}
                        <div className="relative min-h-[168px] overflow-hidden bg-gradient-to-br from-[#1f62ff] via-[#1754ef] to-[#1142d4] p-6 pb-8">
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-5 right-1 select-none text-[110px] font-black leading-none tracking-[-0.08em] text-white/[0.08]"
                            >
                                AI
                            </span>
                            <div className="relative z-10">
                                <p className="text-[10.5px] font-medium text-blue-100/80">
                                    your studio, on-device
                                </p>
                                <h4 className="mt-1.5 max-w-[12rem] text-[28px] font-extrabold leading-[0.98] tracking-[-0.04em] text-white">
                                    Build from any photo
                                </h4>
                                <p className="mt-2.5 max-w-[14.5rem] text-[10.5px] leading-[1.35] text-blue-100/75">
                                    Cut out, refine with a tiny brush &amp; place from 3D.
                                </p>
                            </div>
                            {/* Subtle tilted phone top bezel peek */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-4 right-3 h-7 w-36 -rotate-[3deg] rounded-t-xl border-t-2 border-white/15 bg-[#090b10] shadow-lg transition-transform duration-500 group-hover:-translate-y-0.5"
                            />
                        </div>

                        {/* Bottom Dark Area */}
                        <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#e8be4a]">
                                    02 · Build from any photo
                                </p>
                                <h3 className="mt-2.5 text-[21px] font-bold leading-[1.15] tracking-[-0.03em] text-white">
                                    Start with any photo.
                                </h3>
                                <p className="mt-2.5 text-[13px] leading-[1.58] text-[#9fa4b0]">
                                    Turn your gallery photos into depth wallpapers using on-device
                                    AI subject isolation, precision brushes, erasers, magnification,
                                    and intuitive editing tools.
                                </p>
                            </div>
                            <p className="mt-6 text-[11px] font-semibold text-[#e8be4a]">
                                On-device AI processing.
                            </p>
                        </div>
                    </article>

                    {/* Row 2 — Cards 03, 04, 05 */}
                    {middleCards.map((card) => (
                        <article
                            key={card.eyebrow}
                            className="group flex flex-col overflow-hidden rounded-[18px] bg-[#15161b]"
                        >
                            {/* Top Colored Banner */}
                            <div className={`relative min-h-[164px] overflow-hidden p-6 pb-8 ${card.bannerClass}`}>
                                {card.watermark && (
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute -bottom-4 -right-2 select-none text-[96px] font-black leading-none tracking-[-0.07em] text-white/[0.08]"
                                    >
                                        {card.watermark}
                                    </span>
                                )}

                                <div className="relative z-10">
                                    <p className={`text-[10.5px] font-medium ${card.bannerEyebrowClass}`}>
                                        {card.bannerEyebrow}
                                    </p>
                                    <h4 className={`mt-1.5 max-w-[13.5rem] text-[27px] font-extrabold leading-[0.98] tracking-[-0.04em] ${card.bannerTitleClass}`}>
                                        {card.bannerTitle}
                                    </h4>
                                    {card.bannerSubtitle && (
                                        <p className={`mt-2.5 max-w-[15rem] text-[10.5px] leading-[1.35] ${card.bannerSubtitleClass}`}>
                                            {card.bannerSubtitle}
                                        </p>
                                    )}
                                    {card.pills && (
                                        <div className="mt-3 flex flex-wrap gap-1.5">
                                            {card.pills.map((pill) => (
                                                <span
                                                    key={pill.label}
                                                    className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-bold tracking-[-0.01em] shadow-sm ${pill.className}`}
                                                >
                                                    {pill.label}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {card.showPhonePeek && card.phonePeekVariant === "center" && (
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute -bottom-3 right-6 h-5 w-32 rounded-t-[10px] bg-[#0a0b0f] shadow-md transition-transform duration-500 group-hover:-translate-y-0.5"
                                    />
                                )}

                                {card.showPhonePeek && card.phonePeekVariant === "right" && (
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute -bottom-3 right-5 flex h-6 w-28 items-start justify-end rounded-t-[12px] border-t border-white/15 bg-[#0a0b0f] px-3 pt-1.5 shadow-md transition-transform duration-500 group-hover:-translate-y-0.5"
                                    >
                                        <span className="size-1.5 rounded-full bg-white/30" />
                                    </div>
                                )}
                            </div>

                            {/* Bottom Dark Content */}
                            <div className="flex flex-1 flex-col justify-between p-6">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#e8be4a]">
                                        {card.eyebrow}
                                    </p>
                                    <h3 className="mt-2.5 text-[21px] font-bold leading-[1.15] tracking-[-0.03em] text-white">
                                        {card.title}
                                    </h3>
                                    <p className="mt-2.5 text-[13px] leading-[1.58] text-[#9fa4b0]">
                                        {card.description}
                                    </p>
                                </div>
                                <p className="mt-6 text-[11px] font-semibold text-[#e8be4a]">
                                    {card.footer}
                                </p>
                            </div>
                        </article>
                    ))}

                    {/* Card 06 — Full Width Horizontal Split */}
                    <article className="group grid min-h-[245px] grid-cols-1 overflow-hidden rounded-[18px] bg-[#15161b] md:col-span-2 md:grid-cols-[0.42fr_0.58fr] lg:col-span-3">
                        {/* Left Dark Panel */}
                        <div className="flex flex-col justify-between p-6 sm:p-8">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#e8be4a]">
                                    06 · Preview live &amp; apply fast
                                </p>
                                <h3 className="mt-3 max-w-sm text-[22px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[25px]">
                                    What you see is what you get.
                                </h3>
                                <p className="mt-3 max-w-sm text-[13px] leading-[1.58] text-[#9fa4b0]">
                                    Preview your creation and apply it directly to your Home Screen,
                                    Lock Screen, or both.
                                </p>
                            </div>
                            <p className="mt-8 text-[11px] font-semibold text-[#e8be4a]">
                                One-tap application.
                            </p>
                        </div>

                        {/* Right Emerald Preview Panel */}
                        <div className="relative min-h-[240px] overflow-hidden bg-[#0bb87e] md:min-h-[260px]">
                            <div className="absolute left-1/2 top-1/2 aspect-[9/17] w-[265px] -translate-x-1/2 -translate-y-1/2 rotate-[5deg] overflow-hidden rounded-[34px] border-[7px] border-[#0d1012] bg-black shadow-[0_24px_55px_rgba(0,0,0,0.42)] transition-transform duration-500 ease-out group-hover:rotate-[3deg] group-hover:scale-[1.02] sm:w-[300px] lg:w-[330px]">
                                <Image
                                    src="/feature-depth-2.jpg"
                                    alt="Preview of a depth wallpaper with a 11:02 glass clock behind a sports car spoiler against misty mountains"
                                    fill
                                    sizes="(max-width: 640px) 265px, (max-width: 1024px) 300px, 330px"
                                    className="object-cover object-[center_42%]"
                                />
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
