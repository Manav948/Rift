import Image from "next/image";
import { ImagePlus, SlidersHorizontal, Smartphone } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Choose your photo",
        description: "Select any photo from your Android gallery.",
        image: "/before.jpeg",
        imageAlt: "A photo selected for a depth wallpaper",
        Icon: ImagePlus,
    },
    {
        number: "02",
        title: "Build your depth",
        description: "Let on-device AI isolate your subject. Customize the Liquid Glass clock, gradients, text, and stickers.",
        image: "/feature.png",
        imageAlt: "Wallpaper customization controls",
        Icon: SlidersHorizontal,
    },
    {
        number: "03",
        title: "Make it yours",
        description: "Preview your creation and apply it to your Home Screen, Lock Screen, or both.",
        image: "/feature-depth-2.jpg",
        imageAlt: "A finished depth wallpaper preview",
        Icon: Smartphone,
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="bg-[#09090c] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 max-w-md sm:mb-10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#e8be4a]">
                        Create something different
                    </p>
                    <h2 className="mt-2.5 text-[2rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[2.6rem]">
                        From photo to
                        <br />
                        depth. In moments.
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {steps.map(({ number, title, description, image, imageAlt, Icon }) => (
                        <article key={number} className="rounded-[18px] border border-white/[0.04] bg-[#15161b] p-4 sm:p-5">
                            <div className="mb-3 flex items-center justify-between text-[#f2c94c]">
                                <span className="text-[10px] font-bold uppercase tracking-[0.08em]">Step {number}</span>
                                <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
                            </div>
                            {number === "02" ? (
                                <div className="relative flex aspect-[1.9/1] flex-col justify-center overflow-hidden rounded-xl bg-[#1948e5] px-4 text-white">
                                    <p className="text-[9px] font-semibold text-white/90">your studio, on-device</p>
                                    <p className="mt-1 max-w-[12rem] text-[25px] font-extrabold leading-[0.9] tracking-[-0.045em] sm:text-[27px]">
                                        Build from
                                        <br />
                                        any photo
                                    </p>
                                    <p className="mt-2 max-w-[15rem] text-[8px] leading-[1.35] text-white/85">
                                        Cut out, refine with a lasso brush &amp; pin-frame 1:1.
                                    </p>
                                    <span aria-hidden="true" className="absolute -bottom-8 right-8 size-24 rotate-12 bg-white/[0.04]" />
                                    <span aria-hidden="true" className="absolute -bottom-10 right-24 size-16 bg-white/[0.035]" />
                                </div>
                            ) : (
                                <div className="relative aspect-[1.9/1] overflow-hidden rounded-xl bg-[#0b0c10]">
                                    <Image
                                        src={image}
                                        alt={imageAlt}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover"
                                    />
                                </div>
                            )}
                            <h3 className="mt-3 text-[17px] font-bold leading-tight tracking-[-0.02em]">{title}</h3>
                            <p className="mt-1 text-[12px] leading-[1.5] text-[#9fa4b0]">{description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}