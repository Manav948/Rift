"use client";
import Image from "next/image";
import StarGithub from "@/components/hero/StarGithub";
import LiveDownloads from "@/components/navbar/LiveDownloads";

const sectionLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#guides" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Privacy", href: "#privacy" },
  { label: "FAQ", href: "#faq" },
  { label: "Install", href: "#install" },
];

const linkClass =
  "whitespace-nowrap text-xs font-medium text-white/75 transition-colors hover:text-white focus-visible:text-white";

const Navbar = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-50 px-4 pt-3 sm:px-8 sm:pt-5 lg:px-12">
      <nav
        className="mx-auto flex min-h-14 w-full max-w-360 items-center justify-between gap-2 sm:min-h-16 sm:gap-4 xl:grid xl:grid-cols-[1fr_auto_1fr]"
        aria-label="Main navigation"
      >
        <a
          className="group inline-flex min-w-0 shrink-0 items-center gap-2 text-white no-underline sm:gap-2.5 xl:justify-self-start"
          href="#home"
          aria-label="Rift home"
        >
          <Image
            src="/logo.png"
            width={56}
            height={56}
            alt=""
            priority
            className="h-9 w-9 shrink-0 object-contain drop-shadow-[0_0_16px_rgba(91,102,255,0.48)] sm:h-10 sm:w-10"
          />
          <span className="bg-linear-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-sm font-bold leading-none tracking-[0.12em] text-transparent sm:text-lg">
            RIFT
          </span>
        </a>

        <div className="hidden items-center justify-center gap-4 xl:flex xl:justify-self-center 2xl:gap-5">
          {sectionLinks.map((link) => (
            <a key={link.href} className={linkClass} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2.5 xl:justify-self-end">
          <LiveDownloads />
          <StarGithub compactOnMobile />
          <details className="group relative xl:hidden">
            <summary
              aria-label="Toggle navigation menu"
              className="relative z-60 flex h-7 w-7 cursor-pointer list-none items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-white backdrop-blur-md transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-8 sm:w-8 [&::-webkit-details-marker]:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 transition-transform duration-300 group-open:rotate-90"
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  className="transition-opacity duration-300 group-open:opacity-0"
                />
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  className="opacity-0 transition-opacity duration-300 group-open:opacity-100"
                />
              </svg>
            </summary>
            <div className="mobile-menu-panel fixed inset-0 z-50 flex min-h-dvh flex-col bg-[#101014] px-5 pb-7 pt-16 shadow-2xl sm:px-10 sm:pt-20">
              <div className="mb-5 flex items-center border-b border-white/10 pb-4">
                <a
                  href="#home"
                  aria-label="Rift home"
                  className="inline-flex items-center gap-2.5"
                >
                  <Image
                    src="/logo.png"
                    width={56}
                    height={56}
                    alt=""
                    className="h-10 w-10 object-contain drop-shadow-[0_0_16px_rgba(91,102,255,0.48)]"
                  />
                  <span className="bg-linear-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-base font-bold tracking-[0.12em] text-transparent">
                    RIFT
                  </span>
                </a>
              </div>
              <div className="flex flex-col gap-0.5">
                {sectionLinks.map((link, index) => (
                  <a
                    key={link.href}
                    className="group/link flex items-center gap-4 border-b border-white/6 py-2.5 text-3xl font-medium tracking-tight text-white/60 transition-all duration-300 hover:translate-x-2 hover:border-white/20 hover:text-white focus-visible:translate-x-2 focus-visible:text-white focus-visible:outline-none sm:py-3 sm:text-4xl"
                    href={link.href}
                    onClick={(event) => {
                      event.currentTarget.closest("details")?.removeAttribute("open");
                    }}
                  >
                    <span className="w-6 text-xs text-white/30 transition-colors duration-300 group-hover/link:text-cyan-200">
                      0{index + 1}
                    </span>
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
              <a
                href="https://github.com/dipesht16/Rift"
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-medium text-white/80 transition-colors duration-300 hover:text-white"
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
