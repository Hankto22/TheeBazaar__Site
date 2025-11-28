export const LocationWithMap = () => {
  return (
    <section className="relative py-16 px-6 bg-primary text-shell">

      {/* text */}
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2">

        {/* Left Location Info */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Find Us</h2>
          <p className="mb-4">Ruringu, Opposite Mary Immaculate Hospital</p>
          <p className="mb-4">Nyeri – Karatina Highway</p>
          <p className="mb-4">Nyeri, Kenya</p>

          <h3 className="text-xl font-semibold mt-6">Phone</h3>
          <p>+254 700 000 000</p>
          <p>+254 721 000 000</p>

          <h3 className="text-xl font-semibold mt-6">Working Hours</h3>
          <p>Mon – Sat: 7:00 AM – 7:00 PM</p>
          <p>Sun: 8:00 AM – 6:00 PM</p>
        </div>

        {/* Map Embed */}
        <div className="rounded-xl overflow-hidden shadow-xl h-[350px]">
          <iframe
            className="w-full h-full"
            src="https://maps.google.com/maps?q=Mary+Immaculate+Hospital+Nyeri+Kenya&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};