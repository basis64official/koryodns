"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

function KoryoDnsLogo({ className = "w-20 h-20" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-label="KoryoDNS Logo"
        >
            <rect width="40" height="40" rx="10" fill="#18181B" />
            <path
                d="M12 11V29M12 20L21 11M16.5 15.5L23 29"
                stroke="#F4F4F5"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="28" cy="14" r="3" fill="#EF4444" />
            <path
                d="M28 21V29"
                stroke="#71717A"
                strokeWidth="2.8"
                strokeLinecap="round"
            />
        </svg>
    );
}

function BlockedDomainContent() {
    const searchParams = useSearchParams();
    const [blockedDomain, setBlockedDomain] = useState<string>("unknown-domain");
    const [blockReason, setBlockReason] = useState<string>("Security / Content Policy");
    const [timestamp, setTimestamp] = useState<string>("");

    useEffect(() => {
        const queryDomain = 'tiktok.com'; //searchParams.get("domain") || searchParams.get("url");
        const queryReason = searchParams.get("reason") || searchParams.get("category");

        if (queryDomain) {
            setBlockedDomain(queryDomain);
        } else if (typeof window !== "undefined" && document.referrer) {
            try {
                const refUrl = new URL(document.referrer);
                setBlockedDomain(refUrl.hostname);
            } catch {
                setBlockedDomain(document.referrer);
            }
        } else if (typeof window !== "undefined") {
            setBlockedDomain(window.location.hostname);
        }

        if (queryReason) {
            setBlockReason(queryReason);
        }

        setTimestamp(new Date().toISOString().replace("T", " ").substring(0, 19) + " UTC");
    }, [searchParams]);

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col justify-between selection:bg-zinc-900 selection:text-white">
            <main className="flex-1 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-xl bg-white border border-zinc-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="bg-red-600 h-1.5 w-full" />

                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Logo Besar di Tengah */}
                        <div className="flex flex-col items-center text-center pt-1">
                            <img src='/logo.png' className="h-20" />
                        </div>

                        {/* Judul & Penjelasan */}
                        <div className="text-center space-y-2">
                            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                                Akses ke Domain Ini Diblokir
                            </h1>
                            <p className="text-sm text-zinc-600 leading-relaxed">
                                Permintaan Anda ditahan oleh <strong>KoryoDNS</strong> karena domain tujuan masuk dalam daftar pembatasan akses.
                            </p>
                        </div>

                        {/* Detail Teknis */}
                        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 font-mono text-xs sm:text-sm space-y-3">
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-zinc-200/80 pb-2.5">
                                <span className="text-zinc-500">Domain Terblokir</span>
                                <span className="font-semibold text-zinc-900 break-all">{blockedDomain}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-zinc-200/80 pb-2.5">
                                <span className="text-zinc-500">Kebijakan / Kategori</span>
                                <span className="text-red-600 font-medium">{'Kebijakan Penyaringan Konten'}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                                <span className="text-zinc-500">Waktu</span>
                                <span className="text-zinc-700">{timestamp || "Memuat waktu..."}</span>
                            </div>
                        </div>

                        {/* Tombol Aksi */}
                        <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3 hidden">
                            <button
                                onClick={() => window.history.back()}
                                className="w-full sm:w-auto px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                            >
                                Kembali ke Halaman Sebelumnya
                            </button>
                            <a
                                href="mailto:admin@koryodns.local?subject=False%20Positive%20Block%20Report"
                                className="w-full sm:w-auto text-center px-4 py-2 bg-white hover:bg-zinc-50 text-zinc-700 border border-zinc-300 text-sm font-medium rounded-lg transition-colors"
                            >
                                Laporkan Kesalahan Blokir
                            </a>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="py-5 text-center text-xs text-zinc-400 font-mono">
                Terlindungi dengan KoryoDNS
            </footer>
        </div>
    );
}

export default function BlockedDomainPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-zinc-50" />}>
            <BlockedDomainContent />
        </Suspense>
    );
}