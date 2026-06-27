import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "./ui/button";
import { Phone, Menu, X } from "lucide-react";
import { BUSINESS_INFO } from "../data/constants";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Spare Parts", href: "/spare-parts" },
    { label: "Contact", href: "/#contact", isAnchor: true },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <div className="hidden sm:flex items-center gap-4">
              <span className="text-slate-300">{BUSINESS_INFO.workingHours}</span>
              <span className="text-amber-400">•</span>
              <span className="text-amber-400">{BUSINESS_INFO.emergencyHours}</span>
            </div>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center gap-2 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-semibold">{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
              <span className="text-slate-900 font-bold text-lg">R&R</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-lg text-slate-900">
                {BUSINESS_INFO.name}
              </p>
              <p className="text-xs text-amber-600 font-medium">
                {BUSINESS_INFO.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              link.isAnchor ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
                >
                  {link.label}
                </a>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.href}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                      isActive
                        ? "text-amber-700 bg-amber-100"
                        : "text-slate-700 hover:text-amber-600 hover:bg-amber-50"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href={`tel:${BUSINESS_INFO.phone}`}>
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </Button>
            <Button variant="primary" size="sm" asChild>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(
                  /\s|\+/g,
                  ""
                )}?text=${encodeURIComponent(
                  "Hi, I need help with printing press services."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                link.isAnchor ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className="px-4 py-3 text-sm font-medium text-slate-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    key={link.label}
                    to={link.href}
                    className={({ isActive }) =>
                      `px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                        isActive
                          ? "text-amber-700 bg-amber-100"
                          : "text-slate-700 hover:text-amber-600 hover:bg-amber-50"
                      }`
                    }
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                )
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-slate-200">
                <Button variant="outline" className="w-full" asChild>
                  <a href={`tel:${BUSINESS_INFO.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </a>
                </Button>
                <Button variant="primary" className="w-full" asChild>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(
                      /\s|\+/g,
                      ""
                    )}?text=${encodeURIComponent(
                      "Hi, I need help with printing press services."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Now
                  </a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}