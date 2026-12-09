export function HeroSection() {
    return (
        <section
            id="beranda"
            className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-transparent text-white md:min-h-[480px]"
        >
            {/* Gradasi halus dari atas ke bawah: menjaga keterbacaan sambil membiarkan langit terbuka */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07162b]/45 via-[#0b1f3a]/25 to-transparent"
            />

            <div className="relative z-10 mx-auto max-w-3xl px-6 pt-24 pb-14 text-center">
                <p className="font-mono text-[11px] tracking-[0.24em] text-sky-200/90 uppercase">
                    Unplugged · DNS Level
                </p>

                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                    DNS Terisolasi dari{" "}
                    <span className="decoration-sky-300/85 underline decoration-[3px] underline-offset-[6px]">
                        Media Sosial
                    </span>
                </h1>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sky-50/95 sm:text-base">
                    Bebaskan ruang kepala dari tarik-menarik linimasa. Putus akses domain
                    media sosial langsung di level DNS supaya waktumu balik jadi milikmu.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                    <a
                        href="#pasang-dns"
                        className="rounded-md border border-sky-400/30 bg-[#0b1f3a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:border-sky-300/50 hover:bg-[#102c52]"
                    >
                        Pasang DNS
                    </a>
                    <a
                        href="#panduan"
                        className="rounded-md border border-white/35 bg-[#07162b]/35 px-5 py-2.5 text-sm font-semibold text-sky-50 backdrop-blur-xs transition hover:border-white/60 hover:bg-[#07162b]/55"
                    >
                        Panduan
                    </a>
                </div>

                {/* Status teknis ringan dengan nuansa navy */}
                <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-sky-200/25 bg-[#07162b]/45 px-3.5 py-1 font-mono text-xs text-sky-100/90 backdrop-blur-xs">
                    <span className="h-2 w-2 rounded-full bg-sky-300" />
                    <span>feed-noise</span>
                    <span className="text-sky-200/45">→</span>
                    <span className="font-medium text-white">NXDOMAIN</span>
                </div>
            </div>
        </section>
    );
}