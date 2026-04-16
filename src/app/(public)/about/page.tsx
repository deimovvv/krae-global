"use client";

import { useLocale } from "@/providers/LocaleProvider";

export default function AboutPage() {
    const { t } = useLocale();

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                <p className="text-ui text-muted-foreground mb-8">{t.about.section}</p>
                <h1 className="text-foreground max-w-4xl mb-16">
                    {t.about.heading1}
                    <br />
                    <span className="text-muted-foreground">{t.about.heading2}</span>
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-32">
                    <div>
                        <p className="text-lg leading-relaxed text-muted-foreground mb-8">
                            {t.about.p1}
                        </p>
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            {t.about.p2}
                        </p>
                    </div>
                    <div>
                        <p className="text-lg leading-relaxed text-muted-foreground mb-8">
                            {t.about.p3}
                        </p>
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            {t.about.p4}
                        </p>
                    </div>
                </div>

                <div className="divider mb-32" />

                {/* Principles */}
                <div className="max-w-3xl">
                    <p className="text-ui text-muted-foreground mb-12">{t.about.principlesTitle}</p>
                    <div className="space-y-8">
                        {t.about.principles.map((principle, i) => (
                            <div key={i} className="border-b border-border pb-8">
                                <h3 className="text-xl text-foreground mb-2">{principle.title}</h3>
                                <p className="text-muted-foreground">{principle.body}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="section-gap" />
            </div>
        </main>
    );
}
