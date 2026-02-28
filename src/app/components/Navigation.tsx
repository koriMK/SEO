import { Link, useLocation } from "react-router";
import { Flame, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Flame className="h-10 w-10 text-orange-500 transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 bg-orange-400 blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
                tikiSEO
              </span>
              <p className="text-xs text-slate-600">Your Digital Guide</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`transition-colors ${
                isActive("/")
                  ? "text-orange-600 font-semibold"
                  : "text-slate-700 hover:text-orange-600"
              }`}
            >
              Home
            </Link>
            <Link
              to="/services"
              className={`transition-colors ${
                isActive("/services")
                  ? "text-orange-600 font-semibold"
                  : "text-slate-700 hover:text-orange-600"
              }`}
            >
              Services
            </Link>
            <Link
              to="/about"
              className={`transition-colors ${
                isActive("/about")
                  ? "text-orange-600 font-semibold"
                  : "text-slate-700 hover:text-orange-600"
              }`}
            >
              About
            </Link>
            <Link
              to="/blog"
              className={`transition-colors ${
                isActive("/blog")
                  ? "text-orange-600 font-semibold"
                  : "text-slate-700 hover:text-orange-600"
              }`}
            >
              Blog
            </Link>
            <a
              href="/#contact"
              className="bg-gradient-to-r from-orange-600 to-amber-600 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-orange-500/30 transition-all"
            >
              Get Started
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-700 hover:text-orange-600 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive("/")
                    ? "text-orange-600 font-semibold"
                    : "text-slate-700 hover:text-orange-600"
                }`}
              >
                Home
              </Link>
              <Link
                to="/services"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive("/services")
                    ? "text-orange-600 font-semibold"
                    : "text-slate-700 hover:text-orange-600"
                }`}
              >
                Services
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive("/about")
                    ? "text-orange-600 font-semibold"
                    : "text-slate-700 hover:text-orange-600"
                }`}
              >
                About
              </Link>
              <Link
                to="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive("/blog")
                    ? "text-orange-600 font-semibold"
                    : "text-slate-700 hover:text-orange-600"
                }`}
              >
                Blog
              </Link>
              <a
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-gradient-to-r from-orange-600 to-amber-600 text-white px-6 py-2.5 rounded-full text-center"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}