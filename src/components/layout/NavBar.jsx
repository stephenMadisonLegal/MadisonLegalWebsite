import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NavBar() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "How Automation Works", path: "/how-automation-works" },
    { name: "Security", path: "/security" },
    { name: "Meet the Founders", path: "/meet-the-founders" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center space-x-2 shrink-0 group">
          <Scale className="text-blue-600 h-8 w-8 transition-transform group-hover:scale-110" />
          <span className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            MadisonLegal
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-semibold transition-colors hover:text-blue-600 ${
                location.pathname === link.path
                  ? "text-blue-600"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex items-center shrink-0">
          <Button asChild size="sm" className="bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-none text-white font-bold px-6 shadow-lg shadow-purple-500/30 animate-scale-pulse hover:animate-none transition-all">
            <Link to="/book-a-demo">Book a Demo</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
