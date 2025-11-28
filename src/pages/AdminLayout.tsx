import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { AdminSidebar } from "../components/dashboard/AdminSidebar";
import { AdminServicesPage } from "./admin/AdminServicesPage";
import { AdminGalleryPage } from "./admin/AdminGalleryPage";
import { AdminNotificationsPage } from "./admin/AdminNotificationsPage";
import { AdminProfilePage } from "./admin/AdminProfilePage";
import { getAllBookings, updateBookingStatus } from "../lib/api";

const AdminOverview = () => {
  // In real app, fetch these from /api/admin/stats
  const stats = {
    todayBookings: 7,
    monthBookings: 123,
    revenueEstimate: 84250,
    topService: "Premium Wash",
  };

  const weeklyData = [
    { label: "Mon", value: 5 },
    { label: "Tue", value: 8 },
    { label: "Wed", value: 6 },
    { label: "Thu", value: 10 },
    { label: "Fri", value: 14 },
    { label: "Sat", value: 18 },
    { label: "Sun", value: 4 },
  ];

  const maxVal = Math.max(...weeklyData.map((d) => d.value));

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-shell">
        Admin Overview
      </h1>

      {/* Top stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
        <div className="rounded-2xl bg-ink-soft p-4">
          <p className="text-shell/60">Bookings (today)</p>
          <p className="mt-2 text-2xl font-semibold">{stats.todayBookings}</p>
        </div>
        <div className="rounded-2xl bg-ink-soft p-4">
          <p className="text-shell/60">Bookings (this month)</p>
          <p className="mt-2 text-2xl font-semibold">
            {stats.monthBookings}
          </p>
        </div>
        <div className="rounded-2xl bg-ink-soft p-4">
          <p className="text-shell/60">Est. revenue (KSh)</p>
          <p className="mt-2 text-2xl font-semibold">
            {stats.revenueEstimate.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl bg-ink-soft p-4">
          <p className="text-shell/60">Top service</p>
          <p className="mt-2 text-lg font-semibold">
            {stats.topService}
          </p>
        </div>
      </div>

      {/* Simple bar chart with pure Tailwind */}
      <div className="rounded-2xl bg-ink-soft p-4">
        <p className="mb-3 text-sm font-semibold text-shell">
          Weekly Bookings
        </p>
        <div className="flex items-end gap-3 h-40">
          {weeklyData.map((d) => (
            <div
              key={d.label}
              className="flex flex-1 flex-col items-center gap-1"
            >
              <div
                className="w-full rounded-t-full bg-primary"
                style={{
                  height: `${(d.value / maxVal) * 100}%`,
                }}
              />
              <span className="text-[11px] text-shell/70">
                {d.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdminBookings = () => {
  const [bookings, setBookings] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await getAllBookings();
      setBookings(data.data || data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      await updateBookingStatus(bookingId, newStatus);
      // Update local state
      setBookings(prev => prev.map((b: any) =>
        b.id === bookingId ? { ...b, status: newStatus } : b
      ));
    } catch (err: any) {
      alert("Failed to update status: " + err.message);
    }
  };

  if (loading) return <p className="text-sm text-shell/80">Loading bookings...</p>;
  if (error) return <p className="text-sm text-red-400">Error: {error}</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-shell">All Bookings</h2>
      {bookings.length === 0 ? (
        <p className="text-sm text-shell/60">No bookings yet.</p>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking: any) => (
            <div key={booking.id} className="rounded-xl border border-ink-soft bg-ink-soft p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-shell">{booking.service?.name}</p>
                  <p className="text-sm text-shell/70">{booking.fullName} - {booking.phone}</p>
                  <p className="text-sm text-shell/70">
                    {new Date(booking.pickupDate).toLocaleDateString()} at {booking.pickupTimeSlot}
                  </p>
                  <p className="text-sm text-shell/70">{booking.pickupAddress}</p>
                </div>
                <select
                  value={booking.status}
                  onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                  className="rounded px-2 py-1 text-xs bg-ink text-shell border border-shell/30"
                >
                  <option value="PENDING">Pending</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
const AdminCustomers = () => (
  <p className="text-sm text-shell/80">
    Customer list + details will go here.
  </p>
);

export const AdminLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-ink">
      <AdminSidebar />
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-64 bg-ink-soft">
            <AdminSidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1">
        <div className="flex items-center justify-between border-b border-ink-soft bg-ink-soft/60 px-4 py-3">
          <h1 className="text-sm font-semibold text-shell">
            Admin Panel
          </h1>
          <button
            className="rounded-full border border-shell/30 px-3 py-1 text-xs text-shell md:hidden"
            onClick={() => setMobileOpen(true)}
          >
            Menu
          </button>
        </div>

        <div className="p-4">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/bookings" element={<AdminBookings />} />
            <Route path="/customers" element={<AdminCustomers />} />
            <Route path="/services" element={<AdminServicesPage />} />
            <Route path="/gallery" element={<AdminGalleryPage />} />
            <Route path="/notifications" element={<AdminNotificationsPage />} />
            <Route path="/profile" element={<AdminProfilePage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};