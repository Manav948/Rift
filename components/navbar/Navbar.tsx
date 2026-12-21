import Image from 'next/image';
import Letstalk from '@/components/Letstalk';

const Navbar = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-50 px-5 pt-4 sm:px-8 sm:pt-5 lg:px-12">
      <nav
        className="mx-auto grid min-h-16 w-full max-w-360 grid-cols-[1fr_auto_1fr] items-center"
        aria-label="Main navigation"
      >
        <div className="flex items-center">
          <a
            className="group inline-flex items-center gap-2.5 text-white no-underline"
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
        </div>

        <div className="hidden items-center gap-8 sm:flex">
          <a className="text-sm font-medium text-white transition-colors hover:text-white/70" href="#home">
            Home
          </a>
          <a className="text-sm font-medium text-white/65 transition-colors hover:text-white" href="#hero-details">
            About
          </a>
          <a className="text-sm font-medium text-white/65 transition-colors hover:text-white" href="mailto:hello@rift.dev">
            Contact
          </a>
        </div>

        <div className="flex justify-end">
          <Letstalk />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;