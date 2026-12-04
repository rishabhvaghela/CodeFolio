import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Code2 } from "lucide-react";

function Skeleton({ className = "", isDark }) {
    return (
        <div
            className={`skeleton-shimmer ${isDark ? "bg-[#222222]" : "bg-gray-200"
                } ${className}`}
        />
    );
}

export default function FirstVisitLoader() {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            try {
                localStorage.setItem(
                    "codefolio_first_visit_loader_seen",
                    "true"
                );
            } catch (error) {
                console.warn("Could not save loader status:", error);
            }

            setVisible(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if (!visible) return null;

    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div
            role="status"
            aria-label="Loading CodeFolio"
            className={`fixed inset-0 z-[9999] overflow-y-auto ${isDark
                    ? "bg-[#080808] text-white"
                    : "bg-[#f5f5f5] text-gray-900"
                }`}
        >
            {/* Navbar */}
            <nav className="border-b border-white/10">
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                            <Code2 className="h-6 w-6 text-white" />
                        </div>

                        <div className="text-xl font-bold">
                            Code<span className="text-blue-500">Folio</span>
                        </div>
                    </div>

                    <div className="hidden items-center gap-8 md:flex">
                        <Skeleton isDark={isDark} className="h-3 w-16" />
                        <Skeleton isDark={isDark} className="h-3 w-16" />
                        <Skeleton isDark={isDark} className="h-3 w-20" />
                        <Skeleton isDark={isDark} className="h-10 w-24 rounded-md" />
                    </div>

                    <Skeleton isDark={isDark} className="h-9 w-9 rounded-md md:hidden" />
                </div>
            </nav>

            {/* Hero */}
            <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
                <div className="space-y-7">
                    <Skeleton isDark={isDark} className="h-7 w-44 rounded-full" />
                    <div className="space-y-4">
                        <Skeleton isDark={isDark} className="h-12 w-full max-w-xl" />
                        <Skeleton isDark={isDark} className="h-12 w-4/5 max-w-lg" />
                        <Skeleton isDark={isDark} className="h-12 w-3/5 max-w-md" />
                    </div>

                    <div className="space-y-3">
                        <Skeleton isDark={isDark} className="h-4 w-full max-w-md" />
                        <Skeleton isDark={isDark} className="h-4 w-4/5 max-w-sm" />
                    </div>

                    <div className="flex flex-wrap gap-4 pt-3">
                        <Skeleton isDark={isDark} className="h-12 w-36 rounded-md" />
                        <Skeleton isDark={isDark} className="h-12 w-36 rounded-md" />
                    </div>

                    <Skeleton isDark={isDark} className="h-4 w-52" />
                </div>

                {/* Portfolio Preview */}
                <div className={`border p-5 shadow-2xl ${isDark ? "border-white/10 bg-[#0d0d0d]" : "border-gray-200 bg-white"
                    }`}>
                    <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                        <div className="flex gap-2">
                            <div className="h-3 w-3 rounded-full bg-red-500/60" />
                            <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                            <div className="h-3 w-3 rounded-full bg-green-500/60" />
                        </div>
                        <Skeleton isDark={isDark} className="h-3 w-28" />
                    </div>

                    <div className="space-y-5 p-3">
                        <div className="flex items-center gap-4">
                            <Skeleton isDark={isDark} className="h-16 w-16 rounded-full" />
                            <div className="flex-1 space-y-3">
                                <Skeleton isDark={isDark} className="h-5 w-40" />
                                <Skeleton isDark={isDark} className="h-3 w-28" />
                            </div>
                        </div>

                        <Skeleton isDark={isDark} className="h-3 w-full" />
                        <Skeleton isDark={isDark} className="h-3 w-4/5" />

                        <div className="grid grid-cols-2 gap-4 pt-3">
                            <Skeleton isDark={isDark} className="h-28 w-full" />
                            <Skeleton isDark={isDark} className="h-28 w-full" />
                        </div>

                        <Skeleton isDark={isDark} className="h-3 w-2/3" />
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="mx-auto max-w-7xl px-6 py-16">
                <div className="mx-auto mb-12 max-w-xl space-y-4 text-center">
                    <Skeleton isDark={isDark} className="mx-auto h-4 w-28" />
                    <Skeleton isDark={isDark} className="mx-auto h-9 w-72 max-w-full" />
                    <Skeleton isDark={isDark} className="mx-auto h-3 w-full max-w-md" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className={`border p-6 ${isDark ? "border-white/10 bg-[#0d0d0d]" : "border-gray-200 bg-white"
                                }`}
                        >
                            <Skeleton isDark={isDark} className="mb-6 h-12 w-12 rounded-lg" />
                            <Skeleton isDark={isDark} className="mb-4 h-5 w-3/4" />
                            <Skeleton isDark={isDark} className="mb-2 h-3 w-full" />
                            <Skeleton isDark={isDark} className="h-3 w-4/5" />
                        </div>
                    ))}
                </div>
            </section>

            {/* Templates */}
            <section className="mx-auto max-w-7xl px-6 py-16">
                <div className="mx-auto mb-12 max-w-xl space-y-4 text-center">
                    <Skeleton isDark={isDark} className="mx-auto h-4 w-28" />
                    <Skeleton isDark={isDark} className="mx-auto h-9 w-64 max-w-full" />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {[1, 2].map((item) => (
                        <div
                            key={item}
                            className={`border p-4 ${isDark ? "border-white/10 bg-[#0d0d0d]" : "border-gray-200 bg-white"
                                }`}
                        >
                            <Skeleton isDark={isDark} className="h-64 w-full" />
                            <div className="flex justify-between py-5">
                                <Skeleton isDark={isDark} className="h-5 w-32" />
                                <Skeleton isDark={isDark} className="h-5 w-20" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section className="mx-auto max-w-7xl px-6 py-16">
                <div className="mx-auto mb-12 max-w-xl space-y-4 text-center">
                    <Skeleton isDark={isDark} className="mx-auto h-4 w-28" />
                    <Skeleton isDark={isDark} className="mx-auto h-9 w-72 max-w-full" />
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="space-y-4 text-center">
                            <Skeleton isDark={isDark} className="mx-auto h-14 w-14 rounded-full" />
                            <Skeleton isDark={isDark} className="mx-auto h-5 w-40" />
                            <Skeleton isDark={isDark} className="mx-auto h-3 w-full max-w-xs" />
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 px-6 py-10">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
                    <Skeleton isDark={isDark} className="h-6 w-32" />
                    <div className="flex gap-5">
                        <Skeleton isDark={isDark} className="h-3 w-16" />
                        <Skeleton isDark={isDark} className="h-3 w-16" />
                        <Skeleton isDark={isDark} className="h-3 w-16" />
                    </div>
                </div>
            </footer>
        </div>
    );
}
