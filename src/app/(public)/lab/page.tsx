"use client";

import { useLocale } from "@/providers/LocaleProvider";

export default function LabPage() {
    const { t } = useLocale();

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                <p className="text-ui text-muted-foreground mb-8">{t.lab.section}</p>
                <h1 className="text-foreground max-w-4xl mb-8">
                    {t.lab.heading1}
                    <br />
                    <span className="text-muted-foreground">{t.lab.heading2}</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mb-16">
                    {t.lab.description}
                </p>

                <div className="divider mb-16" />

                <div className="section-gap" />
            </div>
        </main>
    );
}
