import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const userLinks = [
  { to: "/dashboard", label: "Overview" },
  { to: "/dashboard/bookings", label: "My Bookings" },
  { to: "/dashboard/history", label: "Wash History" },
  { to: "/dashboard/notifications", label: "Notifications" },
  { to: "/dashboard/profile", label: "Profile" },
];

interface Props {
  onNavigate?: () => void;
}

export const DashboardSidebar: React.FC<Props> = ({ onNavigate }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    onNavigate?.();
  };

  return (
    <aside className="hidden w-60 flex-none border-r border-ink-soft bg-ink-soft/80 px-3 py-4 text-sm text-shell/80 md:block">
      <p className="mb-4 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-accentPink">
        User Dashboard
      </p>
      <nav className="space-y-1">
        {userLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/dashboard"}
            onClick={onNavigate}
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 ${
                isActive
                  ? "bg-primary text-shell"
                  : "hover:bg-ink hover:text-shell"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-8 border-t border-ink-soft pt-4">
        <button
          onClick={handleLogout}
          className="block w-full rounded-lg px-3 py-2 text-left hover:bg-red-600/20 hover:text-red-300"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};