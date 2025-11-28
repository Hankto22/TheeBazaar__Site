import React, { useEffect, useState } from "react";

import hero1 from "../../assets/hero1.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero3.jpg";
import hero4 from "../../assets/hero4.jpg";

const slides = [hero1, hero2, hero3, hero4];

export const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);

  // auto-rotate
  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      5500
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ink via-ink-soft to-shell/5">
      {/* background video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/carwash-hero.mp4"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col justify-center gap-10 px-4 py-24 sm:px-6 lg:flex-row lg:px-8">
        {/* left copy */}
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accentPink">
            Premium Car Care
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-shell sm:text-5xl lg:text-6xl animate-fadeInUp">
            Thee Bazaar{" "}
            <span className="text-accentPink">Carwash</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-shell/80 sm:text-base">
            Experience exceptional car care with our professional pickup
            and drop-off service. We bring the shine to you in Nyeri —
            from quick washes to full premium detailing.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-shell/80">
            <div className="flex items-center gap-2 rounded-full bg-shell/10 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-accentPink" />
              <span>Free Pickup & Drop-off</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-shell/10 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-accentPink" />
              <span>Nyeri – Ruringu</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-shell/10 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-accentPink" />
              <span>Professional Service</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/book"
              className="rounded-full bg-accentPink px-6 py-2 text-sm font-semibold text-ink shadow-lg hover:bg-primary-light"
            >
              Book Now
            </a>
            <a
              href="/services"
              className="rounded-full border border-shell/40 bg-shell/10 px-6 py-2 text-sm font-semibold text-shell hover:border-accentPink hover:text-accentPink"
            >
              View Services
            </a>
          </div>
        </div>

        {/* right "card" – blurred dark panel as in Figma */}
        <div className="mt-10 w-full max-w-md lg:mt-0">
          <div className="rounded-4xl bg-ink/80 p-6 shadow-2xl backdrop-blur border border-shell/10">
            <p className="text-xs uppercase tracking-[0.25em] text-accentPink">
              Today's Slots
            </p>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <p className="text-sm text-shell/80">Next available</p>
                <p className="text-xl font-semibold text-shell">
                  3:00 PM – 4:00 PM
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                Slots open
              </span>
            </div>
            <div className="mt-6 space-y-3 text-sm text-shell/90">
              <div className="flex items-center justify-between">
                <span>Basic Wash</span>
                <span className="font-medium text-accentPink">KSh 500</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Premium Wash</span>
                <span className="font-medium text-accentPink">
                  KSh 1,200
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Deluxe Detail</span>
                <span className="font-medium text-accentPink">
                  From KSh 3,500
                </span>
              </div>
            </div>
            <p className="mt-4 text-[11px] text-shell/70">
              Pricing varies by vehicle size and condition. Confirmed
              totals will be shared after inspection.
            </p>
          </div>
        </div>
      </div>

      {/* simple dots for carousel */}
      <div className="relative z-10 flex justify-center gap-2 pb-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-accentPink" : "w-3 bg-shell/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};