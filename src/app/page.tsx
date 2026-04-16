"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/providers/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { OrganicNetwork } from "@/components/OrganicNetwork";
import { records } from "@/data/records";

const organHrefs = ["/records", "/experiences", "/archive", "/lab", "/community"];

export default function HomePage() {
  const { t } = useLocale();

  return (
    <main className="min-h-screen">
      {/* ── Navigation (shared component) ── */}
      <Navbar />

      {/* ── Hero — Full-screen Organic Network ── */}
      <section className="h-screen relative overflow-hidden bg-background">
        {/* Interactive molecular background */}
        <OrganicNetwork className="absolute inset-0" variant="light" />

        {/* Content overlay */}
        <div className="relative z-10 h-full flex items-center justify-center pointer-events-none">
          <div className="container-krae">
            <div className="max-w-4xl mx-auto text-center">
              <h1
                className="text-foreground mb-5 animate-slide-up"
              >
                {t.hero.title1}
                <br />
                <span className="text-muted-foreground">{t.hero.title2}</span>
              </h1>
              <p className="max-w-lg mx-auto text-base md:text-lg leading-relaxed text-muted-foreground animate-slide-up" style={{ animationDelay: "0.15s", animationFillMode: "both", fontWeight: 400 }}>
                {t.hero.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Cinematic Video ── */}
      <section className="relative w-full" style={{ height: 'clamp(300px, 50vw, 600px)' }}>
        <video
          src="/videos/video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, #0A0A0A)' }} />
      </section>

      {/* ── System Organs (Dark Section) ── */}
      <div className="dark" style={{ background: '#0A0A0A' }}>
        <section className="section-gap">
          <div className="container-krae">
            <p className="text-ui text-muted-foreground mb-16">
              {t.organs.title}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
              {t.organs.items.map((organ, i) => (
                <Link
                  key={i}
                  href={organHrefs[i]}
                  className="organ-card p-8 md:p-12" style={{ background: '#0A0A0A' }}
                >
                  <span className="organ-index text-ui block mb-4" style={{ color: '#9A9A9A' }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="organ-title text-2xl md:text-3xl mb-4" style={{ color: '#EDEDED' }}>
                    {organ.name}
                  </h2>
                  <p className="organ-desc text-sm leading-relaxed" style={{ color: '#9A9A9A' }}>
                    {organ.description}
                  </p>
                </Link>
              ))}

              <div className="hidden lg:block p-8 md:p-12" style={{ background: '#0A0A0A' }}>
                <span className="text-ui block mb-4" style={{ color: '#9A9A9A' }}>∞</span>
                <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: '#9A9A9A' }}>
                  {t.organs.infinity}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── Latest Movements ── */}
      <section className="section-gap">
        <div className="container-krae">
          <div className="flex items-baseline justify-between mb-16">
            <p className="text-ui text-muted-foreground">
              {t.movements.title}
            </p>
            <Link
              href="/archive"
              className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground"
            >
              {t.movements.viewArchive}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {records.slice(0, 3).map((record, i) => (
              <Link
                key={record.slug}
                href={`/records/${record.slug}`}
                className="bg-background group cursor-pointer block"
              >
                <div className="aspect-[4/3] bg-surface relative overflow-hidden">
                  {record.cover ? (
                    <Image
                      src={record.cover}
                      alt={record.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 opacity-[0.07] group-hover:opacity-[0.12] transition-opacity duration-700"
                      style={{
                        background: `radial-gradient(ellipse at ${30 + i * 15}% ${40 + i * 10}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
                      }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6 md:p-8">
                  <span className="text-ui text-muted-foreground block mb-3">
                    {record.format}
                  </span>
                  <h3 className="text-xl text-foreground mb-2 group-hover:translate-x-1.5 transition-transform duration-500">
                    {record.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <p className="text-meta">{record.year}</p>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                    <p className="text-meta">{record.genre.split(" / ")[0]}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container-krae">
        <div className="divider" />
      </div>

      {/* ── Closing Statement + Footer (Dark) ── */}
      <div className="dark" style={{ background: '#0A0A0A' }}>
        <section className="section-gap">
          <div className="container-krae">
            <div className="max-w-3xl mx-auto text-center">
              <h2 style={{ color: '#EDEDED' }} className="mb-8">
                {t.closing.line1}
                <br />
                <span style={{ color: '#9A9A9A' }}>{t.closing.line2}</span>
              </h2>
              <p style={{ color: '#9A9A9A' }} className="leading-relaxed">
                {t.closing.body}
              </p>
            </div>
          </div>
        </section>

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
              <Link href="/about" className="text-ui hover-underline transition-colors" style={{ color: '#9A9A9A' }}>{t.nav.about}</Link>
              <Link href="/contact" className="text-ui hover-underline transition-colors" style={{ color: '#9A9A9A' }}>{t.nav.contact}</Link>
            </div>
            <p className="text-meta" style={{ color: '#9A9A9A' }}>{t.footer.rights} {new Date().getFullYear()}</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
