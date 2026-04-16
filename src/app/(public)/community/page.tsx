"use client";

import { useLocale } from "@/providers/LocaleProvider";

const collaborators = [
    { name: "Rosario Borda", initials: "RB" },
    { name: "Candela Frasson", initials: "CF" },
    { name: "Goniro", initials: "GO" },
    { name: "Deimov", initials: "DM" },
];

export default function CommunityPage() {
    const { t } = useLocale();

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                <p className="text-ui text-muted-foreground mb-8">{t.community.section}</p>
                <h1 className="text-foreground max-w-4xl mb-8">
                    {t.community.heading1}
                    <br />
                    <span className="text-muted-foreground">{t.community.heading2}</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mb-16">
                    {t.community.description}
                </p>

                <div className="divider mb-16" />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
                    {collaborators.map((person) => (
                        <div
                            key={person.name}
                            className="bg-background group p-6 md:p-8 hover:bg-surface-elevated transition-colors duration-500"
                        >
                            {/* Avatar placeholder */}
                            <div className="aspect-square bg-surface relative overflow-hidden mb-6">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span
                                        className="text-3xl md:text-4xl text-foreground/[0.08] group-hover:text-foreground/[0.15] transition-colors duration-500"
                                        style={{ fontFamily: "var(--font-serif)", fontWeight: 300 }}
                                    >
                                        {person.initials}
                                    </span>
                                </div>
                            </div>
                            <h3 className="text-lg text-foreground group-hover:translate-x-1 transition-transform duration-500">
                                {person.name}
                            </h3>
                        </div>
                    ))}
                </div>

                <div className="section-gap" />
            </div>
        </main>
    );
}
