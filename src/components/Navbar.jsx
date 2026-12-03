
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  {
    name: "Services",
    href: "#services",
    dropdown: [
      "Custom Software Development",
      "Website Development",
      "Bank & Payment Integrations",
      "Financial Reconciliation",
      "Healthcare Systems",
    ],
  },
  { name: "Solutions", href: "#solutions" },
  { name: "Projects", href: "#projects" },
  { name: "Industries", href: "#industries" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.localStorage.getItem("theme") === "dark",
  );

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((darkMode) => !darkMode);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      {/* <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"> */}
        <nav className="flex w-full items-center justify-between px-3 py-4 lg:px-4">

        {/* BRAND LOGO */}
        <a href="#home" onClick={closeMenu}
          className="flex items-center gap-2.5">
          {/* <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200"> */}
            {/* <Network size={25} strokeWidth={2.5} /> */}
            <img src="./image/iMara.png" alt="iMaraLinks Logo" className="h-10 w-10 rounded-full" />
          {/* </div> */}

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              iMara<span className="text-blue-600">Links</span>
            </h1>
            <p className="text-[9px] font-bold tracking-[2px] text-slate-500">
              SOFTWARE SOLUTIONS
            </p>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <div key={link.name} className="group relative">
              <a
                href={link.href}
                className="flex items-center gap-1 py-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} />}
              </a>

              {link.dropdown && (
                <div className="invisible absolute left-0 top-full w-64 translate-y-2 rounded-xl border border-slate-100 bg-white p-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {link.dropdown.map((item) => (
                    <a
                      key={item}
                      href="#services"
                      className="block rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 lg:flex"
        >
          Get a Quote <span>→</span>
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-lg p-2 text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
          aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
          aria-pressed={isDarkMode}
          title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-slate-700 hover:bg-blue-50 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <div className="space-y-1 px-5 py-5">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between rounded-lg px-4 py-3 font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {link.name}
                    {link.dropdown && <ChevronDown size={16} />}
                  </a>
                </div>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-4 block rounded-lg bg-blue-600 px-5 py-4 text-center font-bold text-white"
              >
                Get a Quote →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
