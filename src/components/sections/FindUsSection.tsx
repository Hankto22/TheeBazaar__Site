import React from "react";
import { SectionWrapper } from "./SectionWrapper";

export const FindUsSection: React.FC = () => {
  return (
    <SectionWrapper
      id="find-us"
      title="Find Us"
      subtitle="Visit us or let us come to you! We're conveniently located in Ruringu, Nyeri."
      bgVariant="maroon"
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3 text-sm">
          <h3 className="text-lg font-semibold">Location</h3>
          <p>Ruringu, Opposite Mary Immaculate Hospital</p>
          <p>Nyeri – Karatina Highway</p>
          <p>Nyeri, Kenya</p>

          <h3 className="mt-4 text-lg font-semibold">Phone</h3>
          <p>+254 700 000 000</p>
          <p>+254 721 000 000</p>

          <h3 className="mt-4 text-lg font-semibold">Working Hours</h3>
          <p>Monday – Saturday: 7:00 AM – 7:00 PM</p>
          <p>Sunday: 8:00 AM – 6:00 PM</p>

          <h3 className="mt-4 text-lg font-semibold">Email</h3>
          <p>info@theebazaarcarwash.co.ke</p>
        </div>

        <div className="space-y-6 rounded-3xl bg-primary-dark/40 p-6 text-sm shadow-lg">
          <h3 className="text-xl font-semibold">We're Easy to Find!</h3>
          <p>
            Located on the main Nyeri – Karatina Highway, directly opposite
            Mary Immaculate Hospital in Ruringu.
          </p>
          <p className="font-semibold">
            Look for our maroon & black signage!
          </p>
          <p>GPS coordinates available upon request.</p>

          <div className="mt-4 grid gap-3 text-center text-sm sm:grid-cols-3">
            <div className="rounded-full bg-primary-dark/60 px-4 py-2">
              <p className="font-semibold">Free Pickup & Drop-off</p>
              <p className="text-xs">
                Within Nyeri town and surrounding areas
              </p>
            </div>
            <div className="rounded-full bg-primary-dark/60 px-4 py-2">
              <p className="font-semibold">Same Day Service</p>
              <p className="text-xs">
                Book before 10 AM for same-day delivery
              </p>
            </div>
            <div className="rounded-full bg-primary-dark/60 px-4 py-2">
              <p className="font-semibold">Instant Notifications</p>
              <p className="text-xs">
                SMS, WhatsApp, or call when ready
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};