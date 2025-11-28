import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { DashboardSidebar } from "../components/dashboard/DashboardSidebar";
import { useGetUserBookingsQuery, useGetNotificationsQuery } from "../store/apiSlice";

const DashOverview = () => (
  <div>
    <h1 className="text-xl font-semibold text-shell">
      Welcome back!
    </h1>
    <p className="mt-2 text-sm text-shell/70">
      Here you'll see upcoming bookings and wash history.
    </p>
  </div>
);

const DashBookings = () => {
  const { data: bookings = [], isLoading: loading, error } = useGetUserBookingsQuery();

  if (loading) return <p className="text-sm text-shell/80">Loading bookings...</p>;
  if (error) return <p className="text-sm text-red-400">Error loading history</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-shell">My Bookings</h2>
      {bookings.length === 0 ? (
        <p className="text-sm text-shell/60">No bookings yet.</p>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking: any) => (
            <div key={booking.id} className="rounded-xl border border-ink-soft bg-ink-soft p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-shell">{booking.service?.name}</p>
                  <p className="text-sm text-shell/70">
                    {new Date(booking.pickupDate).toLocaleDateString()} at {booking.pickupTimeSlot}
                  </p>
                  <p className="text-sm text-shell/70">{booking.pickupAddress}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  booking.status === 'COMPLETED' ? 'bg-green-600 text-white' :
                  booking.status === 'CONFIRMED' ? 'bg-blue-600 text-white' :
                  booking.status === 'IN_PROGRESS' ? 'bg-yellow-600 text-white' :
                  'bg-gray-600 text-white'
                }`}>
                  {booking.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DashHistory = () => {
  const { data: allBookings = [], isLoading: loading, error } = useGetUserBookingsQuery();
  const bookings = allBookings.filter((b: any) => b.status === 'COMPLETED');

  if (loading) return <p className="text-sm text-shell/80">Loading history...</p>;
  if (error) return <p className="text-sm text-red-400">Error loading bookings</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-shell">Wash History</h2>
      {bookings.length === 0 ? (
        <p className="text-sm text-shell/60">No completed washes yet.</p>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking: any) => (
            <div key={booking.id} className="rounded-xl border border-ink-soft bg-ink-soft p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-shell">{booking.service?.name}</p>
                  <p className="text-sm text-shell/70">
                    Completed on {new Date(booking.updatedAt).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-shell/70">{booking.carModel}</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-600 text-white">
                  COMPLETED
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DashNotifications = () => {
  const { data: notifications = [], isLoading: loading, error } = useGetNotificationsQuery(undefined, {
    pollingInterval: 15000, // Poll every 15 seconds
  });

  if (loading) return <p className="text-sm text-shell/80">Loading notifications...</p>;
  if (error) return <p className="text-sm text-red-400">Error loading notifications</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-shell">Notifications</h2>
      {notifications.length === 0 ? (
        <p className="text-sm text-shell/60">No notifications yet.</p>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification: any) => (
            <div key={notification.id} className="rounded-xl border border-ink-soft bg-ink-soft p-4">
              <h3 className="font-semibold text-shell">{notification.title}</h3>
              <p className="text-sm text-shell/70 mt-1">{notification.message}</p>
              <p className="text-xs text-shell/50 mt-2">
                {new Date(notification.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DashProfile = () => (
  <p className="text-sm text-shell/80">
    Profile settings form goes here.
  </p>
);

export const DashboardLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-ink">
      <DashboardSidebar />
      {/* mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-64 bg-ink-soft">
            <DashboardSidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1">
        <div className="flex items-center justify-between border-b border-ink-soft bg-ink-soft/60 px-4 py-3">
          <h1 className="text-sm font-semibold text-shell">
            User Dashboard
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
            <Route path="/" element={<DashOverview />} />
            <Route path="/bookings" element={<DashBookings />} />
            <Route path="/history" element={<DashHistory />} />
            <Route path="/notifications" element={<DashNotifications />} />
            <Route path="/profile" element={<DashProfile />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};