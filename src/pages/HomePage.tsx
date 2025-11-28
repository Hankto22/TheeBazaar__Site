import React from "react";
import { Hero } from "../components/sections/Hero";
import { ServicesGrid } from "../components/sections/ServicesGrid";
import { BookingSection } from "../components/sections/BookingSection";
import { FindUsSection } from "../components/sections/FindUsSection";

export const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <BookingSection />
      <FindUsSection />
    </>
  );
};