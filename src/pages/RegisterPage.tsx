import React, { useState } from "react";
import { SectionWrapper } from "../components/sections/SectionWrapper";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../store/apiSlice";
import { toast } from "sonner";

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [registerUser, { isLoading: loading }] = useRegisterMutation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await registerUser(formData).unwrap();
      // Store token in localStorage
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      toast.success("Registration successful!");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error?.message || "Registration failed");
    }
  };

  return (
    <SectionWrapper
      title="Create an Account"
      subtitle="Track your washes, manage bookings, and more."
      bgVariant="dark"
    >
      <div className="mx-auto max-w-md rounded-3xl bg-ink p-6 shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-shell">
              Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full rounded-full border border-ink-soft bg-ink-soft px-4 py-2 text-sm text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-shell">
              Email
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              type="email"
              className="w-full rounded-full border border-ink-soft bg-ink-soft px-4 py-2 text-sm text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-shell">
              Phone (optional)
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full rounded-full border border-ink-soft bg-ink-soft px-4 py-2 text-sm text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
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
              type="password"
              className="w-full rounded-full border border-ink-soft bg-ink-soft px-4 py-2 text-sm text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-primary px-4 py-2 text-sm font-semibold text-shell hover:bg-primary-light disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-shell/70">
          Already have an account?{" "}
          <Link to="/login" className="text-accentPink hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </SectionWrapper>
  );
};