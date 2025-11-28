import React from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";
import { useServices } from "../../hooks/useServices";

export const ServicesGrid: React.FC = () => {
  const { services, loading, error } = useServices();
  const [search, setSearch] = React.useState("");
  const [type, setType] = React.useState("all");

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(search.toLowerCase()) &&
    (type === "all" || (type === "popular" && service.isPopular))
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <SectionWrapper
        id="services"
        title="Our Services"
        subtitle="Choose from our range of professional car care packages."
        bgVariant="light"
      >
      <div className="mt-6 flex gap-4">
        <input
          className="rounded-full border px-4 py-2"
          placeholder="Search service..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="rounded-full border px-4 py-2"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      {loading && (
        <p className="text-center text-sm text-ink/70">Loading services…</p>
      )}
      {error && (
        <p className="text-center text-sm text-red-600">
          {error}
        </p>
      )}
      {!loading && !error && (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const highlighted = service.isPopular;
            return (
              <article
                key={service.id}
                className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-md ${
                  highlighted
                    ? "border-primary bg-primary text-shell scale-[1.02]"
                    : "border-shell/80 text-ink"
                }`}
              >
                <div className="h-40 w-full bg-ink-soft" />
                {highlighted && (
                  <div className="bg-primary-dark py-1 text-center text-xs font-semibold uppercase tracking-[0.2em] text-shell">
                    Most Popular
                  </div>
                )}
                <div className="flex flex-1 flex-col px-5 pb-4 pt-3">
                  <div className="mb-2 flex items-baseline justify-between">
                    <h3 className="text-xl font-semibold">
                      {service.name}
                    </h3>
                    <span
                      className={`text-sm font-semibold ${
                        highlighted ? "text-shell" : "text-primary"
                      }`}
                    >
                      KSh {service.priceKsh.toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-sm">
                    {service.description}
                  </p>
                  <button
                    className={`mt-4 w-full rounded-full px-4 py-2 text-sm font-semibold ${
                      highlighted
                        ? "bg-shell text-primary-dark hover:bg-shell/90"
                        : "bg-shell/70 text-ink hover:bg-shell"
                    }`}
                  >
                    Select Package
                  </button>
                </div>
              </article>
            );
          })}
          {!services.length && (
            <p className="col-span-full text-center text-sm text-ink/60">
              No services configured yet.
            </p>
          )}
        </div>
      )}
      </SectionWrapper>
    </motion.div>
  );
};