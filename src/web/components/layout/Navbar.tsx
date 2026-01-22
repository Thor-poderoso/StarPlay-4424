import { useState } from "react";
import { Link, useLocation } from "wouter";
import { NotificationBell } from "../ui/NotificationBell";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/games", label: "Jogos" },
  { href: "/profile", label: "Perfil" },
  { href: "/store", label: "Loja" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Suporte" },
];

export function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center neon-glow">
                <svg className="w-6 h-6 md:w-7 md:h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
            </div>
            <span className="text-xl md:text-2xl font-bold font-[Orbitron] gradient-text group-hover:text-glow transition-all">
              StarPlay
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 font-[Exo_2] ${
                  location === link.href
                    ? "bg-gradient-to-r from-[#8B5CF6]/20 to-[#3B82F6]/20 text-white border border-[#8B5CF6]/40"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Login Button */}
          <div className="hidden md:flex items-center gap-3">
            <NotificationBell />
            <Link
              href="/login"
              className="px-4 py-2 text-gray-300 hover:text-white transition-colors font-[Exo_2]"
            >
              Entrar
            </Link>
            <Link
              href="/register"
              className="btn-neon px-6 py-2.5 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-lg font-semibold text-white hover:from-[#A78BFA] hover:to-[#60A5FA] transition-all font-[Exo_2]"
            >
              Registrar
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-[#8B5CF6]/20">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition-all font-[Exo_2] ${
                  location === link.href
                    ? "bg-gradient-to-r from-[#8B5CF6]/20 to-[#3B82F6]/20 text-white border border-[#8B5CF6]/40"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-[#8B5CF6]/20 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-center text-gray-300 hover:text-white transition-colors font-[Exo_2] rounded-lg hover:bg-white/5"
              >
                Entrar
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-neon px-4 py-3 text-center bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-lg font-semibold text-white font-[Exo_2]"
              >
                Registrar
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
