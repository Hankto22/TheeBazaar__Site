import React, { useState, useEffect } from "react";
import { getAdminServices, createService, updateService, deleteService } from "../../lib/api";
import { toast } from "sonner";

interface Service {
  id: string;
  name: string;
  priceKsh: number;
  description: string;
  isPopular: boolean;
  isActive: boolean;
}

export const AdminServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [form, setForm] = useState({
    id: "",
    name: "",
    price: "",
    description: "",
    isPopular: false,
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const data = await getAdminServices();
      setServices(data);
    } catch (error: any) {
      toast.error("Failed to fetch services: " + error.message);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const serviceData = {
        name: form.name,
        priceKsh: parseInt(form.price),
        description: form.description,
        isPopular: form.isPopular,
      };

      if (form.id) {
        // Update
        await updateService(form.id, serviceData);
        toast.success("Service updated successfully");
      } else {
        // Create
        await createService(serviceData);
        toast.success("Service created successfully");
      }

      // Refresh services
      await fetchServices();

      // Reset form
      setForm({
        id: "",
        name: "",
        price: "",
        description: "",
        isPopular: false,
      });
    } catch (error: any) {
      toast.error("Failed to save service: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (service: Service) => {
    setForm({
      id: service.id,
      name: service.name,
      price: service.priceKsh.toString(),
      description: service.description,
      isPopular: service.isPopular,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    try {
      await deleteService(id);
      toast.success("Service deleted successfully");
      await fetchServices();
    } catch (error: any) {
      toast.error("Failed to delete service: " + error.message);
    }
  };

  return (
    <div className="space-y-6 text-sm">
      <h2 className="text-lg font-semibold text-shell">
        Manage Services
      </h2>

      {/* form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl bg-ink-soft p-4"
      >
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-shell/80">
              Name
            </label>
            <input
              className="w-full rounded-full border border-ink-soft bg-ink px-3 py-2 text-xs text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              value={form.name}
              onChange={(e) =>
                setForm((f) => ({ ...f, name: e.target.value }))
              }
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-shell/80">
              Price (KSh)
            </label>
            <input
              className="w-full rounded-full border border-ink-soft bg-ink px-3 py-2 text-xs text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              value={form.price}
              onChange={(e) =>
                setForm((f) => ({ ...f, price: e.target.value }))
              }
              required
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-shell/80">
            Description
          </label>
          <textarea
            className="w-full rounded-2xl border border-ink-soft bg-ink px-3 py-2 text-xs text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
          />
        </div>
        <label className="flex items-center gap-2 text-xs text-shell/80">
          <input
            type="checkbox"
            checked={form.isPopular}
            onChange={(e) =>
              setForm((f) => ({ ...f, isPopular: e.target.checked }))
            }
          />
          Mark as "Most Popular"
        </label>

        <button
          disabled={loading}
          className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-shell hover:bg-primary-light"
        >
          {form.id ? "Update Service" : "Add Service"}
        </button>
      </form>

      {/* table */}
      <div className="rounded-2xl bg-ink-soft p-4">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-shell/60">
          Existing Services
        </h3>
        <div className="space-y-2">
          {services.map((s) => (
            <div
              key={s.id}
              className="flex flex-col gap-2 rounded-xl border border-ink-soft bg-ink px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-shell">
                  {s.name}{" "}
                  {s.isPopular && (
                    <span className="ml-2 rounded-full bg-primary-light/20 px-2 py-[2px] text-[10px] font-semibold text-accentPink">
                      MOST POPULAR
                    </span>
                  )}
                </p>
                <p className="text-xs text-shell/70">
                  {s.description}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-semibold text-accentPink">
                  KSh {s.priceKsh}
                </span>
                <button
                  className="rounded-full border border-shell/30 px-3 py-1 hover:border-accentPink hover:text-accentPink"
                  onClick={() => handleEdit(s)}
                >
                  Edit
                </button>
                <button
                  className="rounded-full border border-red-500/40 px-3 py-1 text-red-300 hover:bg-red-600/20"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {fetchLoading && (
            <p className="text-xs text-shell/60">Loading services...</p>
          )}
          {!fetchLoading && !services.length && (
            <p className="text-xs text-shell/60">
              No services yet. Add one above.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};