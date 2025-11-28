import React from "react";
import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-soft bg-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 text-sm text-shell/80 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-shell">
            Thee Bazaar Carwash
          </p>
          <p className="text-xs">
            Premium car care with pickup & drop-off in Nyeri.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex flex-col">
            <span>© {year} Thee Bazaar Carwash.</span>
            <span>All rights reserved.</span>
          </div>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-accentPink">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-accentPink">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};