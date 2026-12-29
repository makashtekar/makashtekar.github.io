import { useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative flex items-center">
      {/* Desktop navigation */}
      <ul className="hidden md:flex items-center gap-6 text-sm">
        {navItems.map((item, idx) => (
          <li key={item.label}>
            <a
              href={item.href}
              className={`transition-colors duration-200 ${
                idx === 0
                  ? "font-bold text-slate-900"
                  : "font-medium text-slate-500 hover:text-sky-600"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger toggle */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:text-sky-600 transition-colors"
      >
        {open ? <LuX className="w-4 h-4" /> : <LuMenu className="w-4 h-4" />}
      </button>

      {/* Mobile floating dropdown */}
      {open && (
        <div className="md:hidden fixed left-5 right-5 top-16 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 z-50 animate-slide-down">
          <ul className="flex flex-col gap-1">
            {navItems.map((item, idx) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2.5 rounded-xl text-sm transition-colors ${
                    idx === 0
                      ? "font-bold text-slate-900 bg-sky-50"
                      : "font-medium text-slate-600 hover:bg-slate-50 hover:text-sky-600"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
