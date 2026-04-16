import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";

const organs = [
    { name: "Records", href: "/records" },
    { name: "Experiences", href: "/experiences" },
    { name: "Archive", href: "/archive" },
    { name: "Lab", href: "/lab" },
    { name: "Community", href: "/community" },
];

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            {/* ── Navigation (shared component) ── */}
            <Navbar />

            {children}

            {/* ── Footer (Dark) ── */}
            <div style={{ background: '#0A0A0A' }}>
                <footer className="border-t py-12" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <div className="container-krae flex flex-col md:flex-row items-center justify-between gap-6">
                        <Link href="/" className="flex items-center">
                            <Image
                                src="/logo/logoKrae.png"
                                alt="KRAE"
                                width={250}
                                height={50}
                                className="h-8 md:h-12 w-auto opacity-50 transition-opacity hover:opacity-100 scale-125 origin-left"
                            />
                        </Link>
                        <div className="flex items-center gap-8">
                            {organs.map((organ) => (
                                <Link
                                    key={organ.name}
                                    href={organ.href}
                                    className="text-ui hover-underline transition-colors hidden md:block"
                                    style={{ color: '#9A9A9A' }}
                                >
                                    {organ.name}
                                </Link>
                            ))}
                            <Link
                                href="/about"
                                className="text-ui hover-underline transition-colors"
                                style={{ color: '#9A9A9A' }}
                            >
                                About
                            </Link>
                            <Link
                                href="/contact"
                                className="text-ui hover-underline transition-colors"
                                style={{ color: '#9A9A9A' }}
                            >
                                Contact
                            </Link>
                        </div>
                        <p className="text-meta" style={{ color: '#9A9A9A' }}>© {new Date().getFullYear()}</p>
                    </div>
                </footer>
            </div>
        </>
    );
}
