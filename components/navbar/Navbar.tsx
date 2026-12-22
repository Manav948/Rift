import Image from "next/image";
import Letstalk from "@/components/Letstalk";

const sectionLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#guides" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Privacy", href: "#privacy" },
  { label: "FAQ", href: "#faq" },
  { label: "Install", href: "#install" },
];

const linkClass = "whitespace-nowrap text-xs font-medium text-white/75 transition-colors hover:text-white focus-visible:text-white";

const Navbar = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-50 px-5 pt-4 sm:px-8 sm:pt-5 lg:px-12">
      <nav
        className="mx-auto grid min-h-16 w-full max-w-360 grid-cols-[1fr_auto] items-center gap-4 xl:grid-cols-[auto_1fr_auto]"
        aria-label="Main navigation"
      >
        <a
          className="group inline-flex w-fit items-center gap-2.5 text-white no-underline"
          href="#home"
          aria-label="Rift home"
        >
          <Image
            src="/logo.png"
            width={40}
            height={40}
            alt=""
            priority
            className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_0_14px_rgba(91,102,255,0.4)]"
          />
          <span className="bg-linear-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-base font-bold leading-none tracking-[0.12em] text-transparent sm:text-lg">RIFTWALLS</span>
        </a>

        <div className="hidden items-center justify-center gap-3 xl:flex 2xl:gap-4">
          {sectionLinks.map((link) => (
            <a key={link.href} className={linkClass} href={link.href}>{link.label}</a>
          ))}
        </div>

        <div className="flex items-center justify-end gap-3">
          <details className="relative xl:hidden">
            <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 [&::-webkit-details-marker]:hidden">
              Explore
              <span aria-hidden="true" className="text-white/60">⌄</span>
            </summary>
            <div className="absolute top-[calc(100%+10px)] right-0 grid w-[min(86vw,320px)] grid-cols-2 gap-x-5 gap-y-1 rounded-2xl border border-white/10 bg-[#101014]/95 p-4 shadow-2xl backdrop-blur-xl">
              {sectionLinks.map((link) => (
                <a key={link.href} className={`${linkClass} rounded-lg px-2 py-2.5`} href={link.href}>{link.label}</a>
              ))}
            </div>
          </details>
          <Letstalk />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
