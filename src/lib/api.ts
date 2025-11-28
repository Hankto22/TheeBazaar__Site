export interface BookingPayload {
  fullName: string;
  email?: string;
  phone: string;
  carModel: string;
  serviceId: string;
  date: string; // ISO or yyyy-mm-dd
  time: string; // HH:mm
  pickup: boolean;
  notes?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
}

export async function createBooking(payload: BookingPayload) {
  // Hook this to your Hono + Prisma backend.
  // Example Hono route: POST /api/bookings
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to create booking");
    throw new Error(msg || "Failed to create booking");
  }

  return res.json();
}

export async function login(payload: LoginPayload) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Login failed");
    throw new Error(msg || "Login failed");
  }

  return res.json();
}

export async function register(payload: RegisterPayload) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Registration failed");
    throw new Error(msg || "Registration failed");
  }

  return res.json();
}

export async function getUserBookings() {
  const token = localStorage.getItem("token");
  const res = await fetch("/api/bookings", {
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to fetch bookings");
    throw new Error(msg || "Failed to fetch bookings");
  }

  return res.json();
}

export async function getNotifications() {
  const res = await fetch("/api/notifications");

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to fetch notifications");
    throw new Error(msg || "Failed to fetch notifications");
  }

  return res.json();
}

export async function getAdminServices() {
  const token = localStorage.getItem("token");
  const res = await fetch("/api/services/admin", {
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to fetch services");
    throw new Error(msg || "Failed to fetch services");
  }

  return res.json();
}

export async function createService(serviceData: { name: string; priceKsh: number; description: string; isPopular?: boolean }) {
  const token = localStorage.getItem("token");
  const res = await fetch("/api/services", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(serviceData),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to create service");
    throw new Error(msg || "Failed to create service");
  }

  return res.json();
}

export async function updateService(id: string, serviceData: { name?: string; priceKsh?: number; description?: string; isPopular?: boolean; isActive?: boolean }) {
  const token = localStorage.getItem("token");
  const res = await fetch(`/api/services/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(serviceData),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to update service");
    throw new Error(msg || "Failed to update service");
  }

  return res.json();
}

export async function deleteService(id: string) {
  const token = localStorage.getItem("token");
  const res = await fetch(`/api/services/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to delete service");
    throw new Error(msg || "Failed to delete service");
  }

  return res.json();
}

export async function getGalleryItems(type?: string) {
  const url = type ? `/api/gallery?type=${type}` : "/api/gallery";
  const res = await fetch(url);

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to fetch gallery items");
    throw new Error(msg || "Failed to fetch gallery items");
  }

  return res.json();
}

export async function createGalleryItem(galleryData: { type: string; url: string; caption?: string; serviceId?: string; bookingId?: string }) {
  const token = localStorage.getItem("token");
  const res = await fetch("/api/gallery", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(galleryData),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to create gallery item");
    throw new Error(msg || "Failed to create gallery item");
  }

  return res.json();
}

export async function createNotification(notificationData: { title: string; message: string; target?: string }) {
  const token = localStorage.getItem("token");
  const res = await fetch("/api/notifications", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(notificationData),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to create notification");
    throw new Error(msg || "Failed to create notification");
  }

  return res.json();
}

export async function getAllBookings() {
  const token = localStorage.getItem("token");
  const res = await fetch("/api/bookings/admin", {
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to fetch bookings");
    throw new Error(msg || "Failed to fetch bookings");
  }

  return res.json();
}

export async function updateBookingStatus(bookingId: string, status: string) {
  const token = localStorage.getItem("token");
  const res = await fetch(`/api/bookings/${bookingId}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Failed to update booking status");
    throw new Error(msg || "Failed to update booking status");
  }

  return res.json();
}