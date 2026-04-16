import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center">
            <div className="container-krae text-center">
                <p className="text-meta text-muted-foreground mb-6">404</p>
                <h1 className="text-foreground mb-4">
                    Nothing
                    <br />
                    <span className="text-muted-foreground">here.</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-12 max-w-md mx-auto">
                    This page doesn&apos;t exist in the archive — yet.
                </p>
                <Link
                    href="/"
                    className="text-ui text-foreground border border-border-strong px-8 py-3 hover:bg-foreground hover:text-background transition-all duration-500"
                >
                    Back to system
                </Link>
            </div>
        </main>
    );
}
