import React, { useState } from "react";
import { SectionWrapper } from "./SectionWrapper";
import { useServices } from "../../hooks/useServices";
import { useCreateBookingMutation } from "../../store/apiSlice";
import { toast } from "sonner";

export const BookingSection: React.FC = () => {
  const { services } = useServices();
  const [createBooking, { isLoading: loading }] = useCreateBookingMutation();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    carModel: "",
    serviceId: "",
    date: "",
    time: "",
    pickup: true,
    pickupAddress: "",
    notificationMethod: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (value: string) => {
    setFormData(prev => ({ ...prev, notificationMethod: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email || undefined,
        phone: formData.phone,
        carModel: formData.carModel,
        serviceId: formData.serviceId,
        date: formData.date,
        time: formData.time,
        pickup: formData.pickup,
        notes: formData.pickupAddress,
      };

      await createBooking(payload).unwrap();
      toast.success("Booking submitted successfully! We'll confirm within 30 minutes.");

      // Reset form
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        carModel: "",
        serviceId: "",
        date: "",
        time: "",
        pickup: true,
        pickupAddress: "",
        notificationMethod: "",
      });
    } catch (error: any) {
      toast.error(error?.message || "Failed to submit booking");
    }
  };

  return (
    <SectionWrapper
      id="book"
      title="Book Your Service"
      subtitle="Fill out the form below and we'll pick up your car, wash it, and deliver it back to you."
      bgVariant="light"
    >
      <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl bg-white p-6 shadow-md">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">
              Full Name *
            </label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              required
              className="w-full rounded-full border border-shell/80 px-4 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">
              Phone Number *
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full rounded-full border border-shell/80 px-4 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="+254 700 000000"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">
              Email (optional)
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              type="email"
              className="w-full rounded-full border border-shell/80 px-4 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">
              Car Model *
            </label>
            <input
              name="carModel"
              value={formData.carModel}
              onChange={handleInputChange}
              required
              className="w-full rounded-full border border-shell/80 px-4 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Toyota Corolla"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">
              Service Package *
            </label>
            <select
              name="serviceId"
              value={formData.serviceId}
              onChange={handleInputChange}
              required
              className="w-full rounded-full border border-shell/80 px-4 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            >
              <option value="">Select a package</option>
              {services.map(service => (
                <option key={service.id} value={service.id}>
                  {service.name} - KSh {service.priceKsh.toLocaleString()}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">
              Pickup Date *
            </label>
            <input
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              type="date"
              required
              className="w-full rounded-full border border-shell/80 px-4 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">
              Pickup Time *
            </label>
            <input
              name="time"
              value={formData.time}
              onChange={handleInputChange}
              type="time"
              required
              className="w-full rounded-full border border-shell/80 px-4 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-ink">
            Pickup Address *
          </label>
          <input
            name="pickupAddress"
            value={formData.pickupAddress}
            onChange={handleInputChange}
            required
            className="w-full rounded-full border border-shell/80 px-4 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Enter your full address in Nyeri for pickup..."
          />
        </div>

        <div>
          <span className="mb-1 block text-sm font-medium text-ink">
            Notification Method *
          </span>
          <div className="flex flex-wrap gap-4 text-sm text-ink">
            {["SMS", "WhatsApp", "Phone Call"].map((method) => (
              <label key={method} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="notify"
                  checked={formData.notificationMethod === method}
                  onChange={() => handleRadioChange(method)}
                  required
                />
                <span>{method}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full rounded-full bg-primary px-6 py-2 text-sm font-semibold text-shell hover:bg-primary-light disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Booking Request"}
        </button>
        <p className="text-xs text-ink/70">
          Note: After submitting, our team will confirm your booking within 30
          minutes. We'll pick up your car at the scheduled time and notify you
          when it's ready!
        </p>
      </form>
    </SectionWrapper>
  );
};