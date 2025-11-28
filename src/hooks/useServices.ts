import { useGetServicesQuery } from "../store/apiSlice";

export function useServices() {
  const { data: services = [], isLoading: loading, error } = useGetServicesQuery();

  return {
    services,
    loading,
    error: error ? (error as any)?.message || "Error fetching services" : null
  };
}