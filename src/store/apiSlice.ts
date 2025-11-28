import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Service {
  id: string;
  name: string;
  priceKsh: number;
  description: string;
  isPopular: boolean;
  isActive: boolean;
}

export interface Booking {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  carModel: string;
  pickupAddress: string;
  pickupDate: string;
  pickupTimeSlot: string;
  notificationMethod: string;
  status: string;
  service: Service;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryItem {
  id: string;
  type: 'before' | 'after' | 'ongoing';
  url: string;
  caption?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone?: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  token: string;
}

export interface BookingRequest {
  fullName: string;
  email?: string;
  phone: string;
  carModel: string;
  serviceId: string;
  date: string;
  time: string;
  pickup: boolean;
  notes?: string;
}

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Services', 'Bookings', 'Gallery', 'Notifications'],
  endpoints: (builder) => ({
    // Services
    getServices: builder.query<Service[], void>({
      query: () => '/api/services',
      providesTags: ['Services'],
    }),
    getAdminServices: builder.query<Service[], void>({
      query: () => '/api/services/admin',
      providesTags: ['Services'],
    }),
    createService: builder.mutation<Service, Omit<Service, 'id' | 'isActive'>>({
      query: (service) => ({
        url: '/api/services',
        method: 'POST',
        body: service,
      }),
      invalidatesTags: ['Services'],
    }),
    updateService: builder.mutation<Service, { id: string; data: Partial<Service> }>({
      query: ({ id, data }) => ({
        url: `/api/services/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Services'],
    }),
    deleteService: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/services/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Services'],
    }),

    // Bookings
    createBooking: builder.mutation<Booking, BookingRequest>({
      query: (booking) => ({
        url: '/api/bookings',
        method: 'POST',
        body: booking,
      }),
      invalidatesTags: ['Bookings'],
    }),
    getUserBookings: builder.query<Booking[], void>({
      query: () => '/api/bookings',
      providesTags: ['Bookings'],
    }),
    getAllBookings: builder.query<Booking[], void>({
      query: () => '/api/bookings/admin',
      providesTags: ['Bookings'],
    }),
    updateBookingStatus: builder.mutation<Booking, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/api/bookings/${id}/status`,
        method: 'PUT',
        body: { status },
      }),
      invalidatesTags: ['Bookings'],
    }),

    // Gallery
    getGallery: builder.query<GalleryItem[], { type?: string }>({
      query: (params) => ({
        url: '/api/gallery',
        params,
      }),
      providesTags: ['Gallery'],
    }),
    createGalleryItem: builder.mutation<GalleryItem, Omit<GalleryItem, 'id'>>({
      query: (item) => ({
        url: '/api/gallery',
        method: 'POST',
        body: item,
      }),
      invalidatesTags: ['Gallery'],
    }),

    // Notifications
    getNotifications: builder.query<Notification[], void>({
      query: () => '/api/notifications',
      providesTags: ['Notifications'],
    }),
    createNotification: builder.mutation<Notification, { title: string; message: string }>({
      query: (notification) => ({
        url: '/api/notifications',
        method: 'POST',
        body: notification,
      }),
      invalidatesTags: ['Notifications'],
    }),

    // Auth
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/api/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: (userData) => ({
        url: '/api/auth/register',
        method: 'POST',
        body: userData,
      }),
    }),
  }),
});

export const {
  useGetServicesQuery,
  useGetAdminServicesQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useCreateBookingMutation,
  useGetUserBookingsQuery,
  useGetAllBookingsQuery,
  useUpdateBookingStatusMutation,
  useGetGalleryQuery,
  useCreateGalleryItemMutation,
  useGetNotificationsQuery,
  useCreateNotificationMutation,
  useLoginMutation,
  useRegisterMutation,
} = apiSlice;