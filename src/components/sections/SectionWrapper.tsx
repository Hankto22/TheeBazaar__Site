import React from "react";

interface Props {
  id?: string;
  title: string;
  subtitle?: string;
  bgVariant?: "light" | "dark" | "maroon";
  children: React.ReactNode;
}

export const SectionWrapper: React.FC<Props> = ({
  id,
  title,
  subtitle,
  bgVariant = "light",
  children,
}) => {
  const bg =
    bgVariant === "light"
      ? "bg-shell text-ink"
      : bgVariant === "maroon"
      ? "bg-primary text-shell"
      : "bg-ink-soft text-shell";

  return (
    <section id={id} className={`${bg} py-16 px-4 sm:px-6 lg:px-8`}>
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-center text-sm text-shell/80 sm:text-base">
              {subtitle}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
};