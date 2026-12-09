import StarField from "./StarField";

interface ContainerProps {
    children: React.ReactNode;
    bgImage?: string;
    alt?: string;
    className?: string;
}

export function Container({
    children,
    bgImage = "/bg-image.jpg",
    alt = "Background gambar",
    className = "",
}: ContainerProps) {
    return (
        <div
            className={`relative w-full min-h-screen overflow-hidden bg-slate-950 ${className}`}
        >
            {/* Background Gambar */}
            <img
                src={bgImage}
                alt={alt}
                className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Overlay Gelap agar Konten Tetap Jelas */}
            <div
                className="absolute inset-0 bg-neutral-950/0"
                aria-hidden="true"
            />

            <div
                className="absolute inset-0 hidden"
                aria-hidden="true"
            >
                <StarField />
            </div>

            {/* Isi Container */}
            <div className="relative z-10">{children}</div>
        </div>
    );
}