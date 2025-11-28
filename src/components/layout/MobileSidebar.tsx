import React from "react";
import { Link, NavLink } from "react-router-dom";

interface Props {
  open: boolean;
  onClose: () => void;
  user?: any;
  onLogout?: () => void;
}

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/book", label: "Book" },
  { to: "/location", label: "Find Us" },
  { to: "/about", label: "About" },
];

export const MobileSidebar: React.FC<Props> = ({ open, onClose, user, onLogout }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
      ></div>

      <div className="absolute inset-y-0 right-0 w-72 max-w-[80%] bg-ink-soft shadow-xl">
        <div className="flex items-center justify-between border-b border-ink px-4 py-3">
          <span className="text-sm font-semibold text-shell">
            Thee Bazaar Carwash
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-shell/30 px-2 py-1 text-xs text-shell"
          >
            Close
          </button>
        </div>

        <nav className="space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-primary text-shell"
                    : "text-shell/80 hover:bg-ink hover:text-shell"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/book"
            onClick={onClose}
            className="mt-3 block rounded-full bg-primary px-3 py-2 text-center text-sm font-semibold text-shell"
          >
            Book Now
          </Link>
          {user ? (
            <>
              <Link
                to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                onClick={onClose}
                className="mt-3 block rounded-full border border-shell/40 px-3 py-2 text-center text-sm font-semibold text-shell hover:border-accentPink"
              >
                Dashboard
              </Link>
              <button
                onClick={() => {
                  onLogout?.();
                  onClose();
                }}
                className="mt-3 block w-full rounded-full border border-red-500/40 px-3 py-2 text-center text-sm font-semibold text-red-300 hover:bg-red-600/20"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="mt-3 space-y-2">
              <Link
                to="/login"
                onClick={onClose}
                className="block rounded-full border border-shell/40 px-3 py-2 text-center text-sm font-semibold text-shell hover:border-accentPink"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={onClose}
                className="block rounded-full bg-accentPink px-3 py-2 text-center text-sm font-semibold text-ink"
              >
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </div>
  );
};