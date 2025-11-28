import React from "react";
import { SectionWrapper } from "../components/sections/SectionWrapper";

export const AboutPage: React.FC = () => (
  <SectionWrapper
    title="About Thee Bazaar Carwash"
    subtitle="A modern carwash experience built around convenience, quality, and trust."
    bgVariant="dark"
  >
    <div className="mx-auto max-w-3xl space-y-4 text-sm text-shell/80">
      <p>
        Thee Bazaar Carwash was founded to give Nyeri drivers a premium,
        hassle-free way to keep their vehicles spotless. From muddy off-road
        beasts to sleek daily drivers, we handle every vehicle with care.
      </p>
      <p>
        We specialize in pickup & drop-off services so you can keep your
        day moving while we bring the shine back to your car.
      </p>
    </div>
  </SectionWrapper>
);