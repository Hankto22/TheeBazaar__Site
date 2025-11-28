import React, { useState } from "react";
import { SectionWrapper } from "../components/sections/SectionWrapper";
import { Link, useNavigate } from "react-router-dom";
import { useLoginMutation } from "../store/apiSlice";
import { toast } from "sonner";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [login, { isLoading: loading }] = useLoginMutation();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await login(formData).unwrap();
      // Store token in localStorage
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error?.message || "Login failed");
    }
  };

  return (
    <SectionWrapper
      title="Sign In"
      subtitle="Access your bookings and dashboard."
      bgVariant="dark"
    >
      <div className="mx-auto max-w-md rounded-3xl bg-ink p-6 shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-shell">
              Email
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full rounded-full border border-ink-soft bg-ink-soft px-4 py-2 text-sm text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              type="email"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-shell">
              Password
            </label>
            <input
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full rounded-full border border-ink-soft bg-ink-soft px-4 py-2 text-sm text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              type="password"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-primary px-4 py-2 text-sm font-semibold text-shell hover:bg-primary-light disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-shell/70">
          Don't have an account?{" "}
          <Link to="/register" className="text-accentPink hover:underline">
            Register
          </Link>
        </p>
      </div>
    </SectionWrapper>
  );
};