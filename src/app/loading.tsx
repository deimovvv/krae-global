import Image from "next/image";

export default function RootLoading() {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: "#F2F1ED" }}>
            <Image
                src="/logo/logoKrae-dark.png"
                alt="KRAE"
                width={250}
                height={80}
                className="h-28 w-auto scale-150"
                style={{ animation: "logo-breathe 1.8s ease-in-out infinite" }}
                priority
            />
        </div>
    );
}
