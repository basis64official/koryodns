export function Navbar() {
    const navLinks = [
        { label: "Beranda", href: "#beranda" },
        { label: "Fitur", href: "#fitur" },
        { label: "Panduan", href: "#panduan" },
        { label: "FAQ", href: "#faq" },
    ];

    return (
        <header className="fixed top-0 left-0 z-50 w-full bg-linear-to-b from-black/40 to-transparent text-white">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/* Kiri: Logo <img> + Teks Logo Merah Outline Putih */}
                <a href="#" className="flex items-center gap-2.5">
                    <img
                        src="/logo.png"
                        alt="Logo"
                        className="h-8 object-contain"
                    />
                </a>

                {/* Tengah: Link Navigasi Putih */}
                <ul className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-sm font-medium text-white transition hover:text-red-300"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Kanan: Tombol Merah dengan Tulisan Putih */}
                <div className="flex items-center">
                    <a
                        href="#pasang-dns"
                        className="rounded-lg bg-sky-600 border border-sky-400 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-[0.98]"
                    >
                        Pasang DNS
                    </a>
                </div>
            </nav>
        </header>
    );
}