import Button from "@/components/privacy/Button";
import Card from "@/components/privacy/Card";

const principles = [
    {
        title: "Battery friendly",
        description: "Default static mode redraws the clock once per minute. Motion effects are optional and intelligently paused in power-saving conditions.",
    },
    {
        title: "100% local processing",
        description: "Your photos, AI cutouts, and custom stickers stay on your device.",
    },
    {
        title: "Zero tracking",
        description: "No accounts required. No tracking. No unnecessary data collection.",
    },
    {
        title: "Open source",
        description: "Built openly under the GPL-3.0 license. Explore the source code and verify how Rift works.",
    },
];

export default function Privacy() {
    return (
        <section id="privacy" className="overflow-hidden bg-black px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(250px,0.8fr)_minmax(0,1.5fr)] lg:items-center lg:gap-16">
                <div className="max-w-lg">
                    <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">
                        Light on resources. Private by design.
                    </p>
                    <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.055em]">
                        Your creativity stays yours.
                    </h2>
                    <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65 sm:text-base">
                        Make your screen personal while keeping your photos, edits, and choices on your device.
                    </p>
                    <div className="mt-7">
                        <Button/>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {principles.map((principle) => <Card key={principle.title} {...principle} />)}
                </div>
            </div>
        </section>
    );
}
