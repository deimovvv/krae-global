"use client";

import { useLocale } from "@/providers/LocaleProvider";

export default function ContactPage() {
    const { t } = useLocale();

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                <p className="text-ui text-muted-foreground mb-8">{t.contact.section}</p>
                <h1 className="text-foreground max-w-4xl mb-16">
                    {t.contact.heading1}
                    <br />
                    <span className="text-muted-foreground">{t.contact.heading2}</span>
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
                    <div>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                            {t.contact.description}
                        </p>

                        <div className="space-y-8">
                            <div className="border-b border-border pb-6">
                                <p className="text-ui text-muted-foreground mb-2">{t.contact.email}</p>
                                <a
                                    href="mailto:hello@krae.studio"
                                    className="text-foreground hover-underline text-lg"
                                >
                                    hello@krae.studio
                                </a>
                            </div>
                            <div className="border-b border-border pb-6">
                                <p className="text-ui text-muted-foreground mb-2">{t.contact.instagram}</p>
                                <a
                                    href="#"
                                    className="text-foreground hover-underline text-lg"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    @krae.studio
                                </a>
                            </div>
                            <div className="border-b border-border pb-6">
                                <p className="text-ui text-muted-foreground mb-2">{t.contact.location}</p>
                                <p className="text-foreground text-lg">
                                    Buenos Aires, Argentina
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Contact form */}
                    <div>
                        <form className="space-y-8">
                            <div>
                                <label htmlFor="name" className="text-ui text-muted-foreground block mb-3">
                                    {t.contact.nameLabel}
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    className="w-full bg-transparent border-b border-border-strong py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors duration-300"
                                    placeholder={t.contact.namePlaceholder}
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="text-ui text-muted-foreground block mb-3">
                                    {t.contact.emailLabel}
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    className="w-full bg-transparent border-b border-border-strong py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors duration-300"
                                    placeholder={t.contact.emailPlaceholder}
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="text-ui text-muted-foreground block mb-3">
                                    {t.contact.messageLabel}
                                </label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    className="w-full bg-transparent border-b border-border-strong py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors duration-300 resize-none"
                                    placeholder={t.contact.messagePlaceholder}
                                />
                            </div>
                            <button
                                type="submit"
                                className="text-ui text-foreground border border-border-strong px-8 py-3 hover:bg-foreground hover:text-background transition-all duration-500"
                            >
                                {t.contact.send}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="section-gap" />
            </div>
        </main>
    );
}
