import React, { useState } from "react";

export const AdminProfilePage: React.FC = () => {
  const [form, setForm] = useState({
    name: "Admin",
    email: "admin@theebazaarcarwash.co.ke",
    phone: "+254 700 000 000",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: PATCH /api/admin/profile
    alert("Profile saved (hook to backend)");
  };

  return (
    <div className="space-y-6 text-sm">
      <h2 className="text-lg font-semibold text-shell">
        Admin Profile
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl bg-ink-soft p-4"
      >
        {["name", "email", "phone"].map((field) => (
          <div key={field}>
            <label className="mb-1 block text-xs font-semibold text-shell/80 capitalize">
              {field}
            </label>
            <input
              name={field}
              value={(form as any)[field]}
              onChange={handleChange}
              className="w-full rounded-full border border-ink-soft bg-ink px-3 py-2 text-xs text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        ))}
        <button className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-shell hover:bg-primary-light">
          Save Profile
        </button>
      </form>
    </div>
  );
};