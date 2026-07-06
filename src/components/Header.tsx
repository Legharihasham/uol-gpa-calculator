"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gpa-calculator", label: "GPA Calculator" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-200 bg-white sticky top-0 z-50">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link 
          href="/" 
          className="text-lg font-bold text-primary flex items-center gap-2 hover:opacity-90"
        >
          {/* A simple decorative green and gold logo element */}
          <span className="inline-block w-3.5 h-3.5 bg-primary rounded-full ring-2 ring-secondary ring-offset-1"></span>
          UoL GPA Calculator
        </Link>
        <nav className="flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors pb-1 border-b-2 ${
                  isActive
                    ? "text-primary border-primary font-semibold"
                    : "text-slate-600 border-transparent hover:text-primary hover:border-slate-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
