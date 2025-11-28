import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { MobileSidebar } from "./MobileSidebar";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/book", label: "Book" },
  { to: "/location", label: "Find Us" },
  { to: "/about", label: "About" },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-soft bg-ink/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-lg font-black text-shell shadow-lg">
            TB
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">
              Thee Bazaar Carwash
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] text-accentPink">
              Premium Car Care
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-accentPink"
                    : "text-shell/80 hover:text-accentPink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/book"
            className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-shell shadow hover:bg-primary-light"
          >
            Book Now
          </Link>
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                className="rounded-full border border-shell/40 px-4 py-1.5 text-sm font-semibold text-shell hover:border-accentPink hover:text-accentPink"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-full border border-red-500/40 px-4 py-1.5 text-sm font-semibold text-red-300 hover:bg-red-600/20"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="rounded-full border border-shell/40 px-4 py-1.5 text-sm font-semibold text-shell hover:border-accentPink hover:text-accentPink"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-accentPink px-4 py-1.5 text-sm font-semibold text-ink shadow hover:bg-accentPink/90"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* mobile button */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center rounded-md border border-ink-soft p-2 text-shell md:hidden"
        >
          <span className="sr-only">Open menu</span>
          <div className="space-y-1">
            <span className="block h-0.5 w-5 bg-shell"></span>
            <span className="block h-0.5 w-5 bg-shell"></span>
            <span className="block h-0.5 w-5 bg-shell"></span>
          </div>
        </button>

        <MobileSidebar open={open} onClose={() => setOpen(false)} user={user} onLogout={handleLogout} />
      </nav>
    </header>
  );
};