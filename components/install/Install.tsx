export default function Install() {
    return (
        <section id="install" className="relative isolate flex min-h-[390px] items-center justify-center overflow-hidden bg-black px-6 py-[72px] text-center text-[#f5f5f7] max-[600px]:min-h-[350px] max-[600px]:px-5 max-[600px]:py-[58px]">
            <div className="pointer-events-none absolute -inset-x-[18%] -top-[35%] -z-10 h-[440px] rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,255,255,0.07),transparent_68%)]" aria-hidden="true" />
            <div className="w-full max-w-[820px]">
                <p className="mb-5 text-[11px] leading-[1.4] font-extrabold tracking-[.055em] text-white uppercase max-[600px]:mb-4">Ready to install</p>
                <h2 className="m-0 text-[clamp(36px,5.5vw,54px)] leading-[1.08] font-bold tracking-[-.05em] max-[600px]:mx-auto max-[600px]:max-w-[460px] max-[600px]:text-[clamp(34px,9vw,44px)]">Your next wallpaper starts here.</h2>
                <p className="mt-5 mb-7 text-base leading-[1.65] text-[#aaa8b6] max-[600px]:mt-4 max-[600px]:mb-6 max-[600px]:text-sm">
                    Create your own depth. Customize every layer. Make your Android<br className="max-[600px]:hidden" />
                    experience yours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-[14px] max-[600px]:gap-2.5">
                    <a className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-full bg-white px-[23px] text-[13px] font-bold text-[#111114] no-underline transition hover:-translate-y-0.5 hover:bg-[#e5e5e5] max-[600px]:min-h-11 max-[600px]:px-[19px] max-[600px]:text-xs" href="https://github.com/dipesht16/Rift/releases/tag/v2.1.3" aria-label="Download Rift APK">
                        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2.5v7m0 0 2.5-2.5M8 9.5 5.5 7M3 11v2h10v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Download APK
                    </a>
                    <a className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-full border border-[#292830] bg-[#17171d] px-[23px] text-[13px] font-bold text-[#f7f7fa] no-underline transition hover:-translate-y-0.5 hover:border-[#47444f] hover:bg-[#1d1c23] max-[600px]:min-h-11 max-[600px]:px-[19px] max-[600px]:text-xs" href="#obtainium" aria-label="Get Rift on Obtainium">
                        <svg className="h-4 w-4 text-white" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="4.25" y="2" width="7.5" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" /><path d="M7 4h2M7 11.25l1 1 2-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Get on Obtainium
                    </a>
                </div>
                <p className="mt-[27px] mb-0 text-xs leading-[1.6] text-[#eeeef1] max-[600px]:mt-6 max-[600px]:text-[11px]"><strong className="font-bold">Android 8.0+ · Free &amp; Open Source · GPL 3.0</strong></p>
                <p className="mt-[5px] mb-0 text-xs leading-[1.6] text-[#a3a1af] max-[600px]:text-[11px]"><a className="underline-offset-[3px] hover:text-[#f5f5f7]" href="#source">View source on GitHub</a><span aria-hidden="true"> · </span>iOS is currently not supported.</p>
            </div>
        </section>
    );
}
