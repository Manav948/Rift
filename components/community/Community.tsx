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
    return (
        <section id="community" className="overflow-hidden bg-[#08080b] px-1 pt-10 pb-[26px] text-[#f7f7fa] md:px-3 max-[560px]:px-4 max-[560px]:pt-9 max-[560px]:pb-7">
            <div className="mx-auto w-full max-w-[1120px]">
                <div className="mb-[26px] flex items-end justify-between gap-6 max-[560px]:flex-col max-[560px]:items-start max-[560px]:gap-4">
                    <div>
                        <p className="mb-[7px] text-[10px] leading-[1.3] font-extrabold tracking-[.035em] text-[#ffd500] uppercase">Made for the customization community</p>
                        <h2 className="m-0 text-[clamp(27px,3.2vw,38px)] leading-[1.1] font-bold tracking-[-.045em]">Your screen. Your identity.</h2>
                        <p className="mt-[7px] mb-0 text-[13px] leading-[1.5] text-[#a4a2b2]">
                            Join the community, explore creative setups, share your wallpapers, and<br className="max-[560px]:hidden" />
                            discover what others are building with Rift.
                        </p>
                    </div>
                    <a className="mb-px inline-flex min-h-[34px] flex-none items-center justify-center gap-2 rounded-full border border-[#25252d] bg-[#15151b] px-[14px] text-[10px] font-semibold text-[#f7f7fa] no-underline transition hover:border-[#ffd50080] hover:bg-[#1b1b22]" href="#community">
                        Explore the Community <span className="text-[#ffd500]" aria-hidden="true">▣</span>
                    </a>
                </div>
                <div className="grid grid-cols-3 gap-[14px] max-[560px]:grid-cols-1 max-[560px]:gap-3">
                    {showcases.map((item) => <CommunityCard key={item.image} item={item} />)}
                </div>
            </div>
        </section>
    );
}
