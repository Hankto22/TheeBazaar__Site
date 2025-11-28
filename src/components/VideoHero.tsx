import React from "react";

interface Props {
  title: string;
  subtitle?: string;
  videoSrc: string;
  fallbackImage?: string;
  height?: string; // default: h-[80vh]
  children?: React.ReactNode;
}

export const VideoHero: React.FC<Props> = ({
  title,
  subtitle,
  videoSrc,
  fallbackImage,
  height = "h-[85vh]",
  children,
}) => {
  return (
    <section className={`relative w-full ${height} overflow-hidden`}>
      {/* Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster={fallbackImage}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-ink/70"></div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6 text-shell">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-shell/80 sm:text-base">
            {subtitle}
          </p>
        )}

        {/* Extra buttons or elements */}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
};