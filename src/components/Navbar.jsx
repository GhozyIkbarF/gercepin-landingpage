import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Beranda", path: "/" },
  { name: "Gabung jadi mitra", path: "/join-mitra" },
  { name: "Tentang", path: "/#tentang" },
  { name: "Layanan", path: "/#layanan" },
  { name: "FAQ", path: "/#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-lavender/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <span className="text-xl font-bold text-primary">Gercepin</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  location.pathname === link.path
                    ? "text-accent"
                    : "text-primary/70"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          {/* <div className="hidden md:flex items-center gap-3">
            <Link
              to="/marketplace"
              className="text-sm font-medium text-primary/70 hover:text-accent transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/marketplace"
              className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-accent to-primary-light rounded-full hover:shadow-lg hover:shadow-accent/25 transition-all duration-300"
            >
              Daftar Sekarang
            </Link>
          </div> */}

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-lavender/60 animate-fadeIn">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setOpen(false)}
                className="block text-sm font-medium text-primary/70 hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/marketplace"
              onClick={() => setOpen(false)}
              className="block w-full text-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-accent to-primary-light rounded-full"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
