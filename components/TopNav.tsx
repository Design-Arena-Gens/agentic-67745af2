"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { classNames } from "@/lib/utils";

const marketingLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" }
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-content-center rounded-xl bg-brand-600 text-white font-semibold">
            PS
          </span>
          <div>
            <p className="font-semibold text-lg">PaySure</p>
            <p className="text-xs text-slate-500">Trusted B2B Payments + Smart Accounting</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {marketingLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={classNames(
                "transition hover:text-brand-600",
                pathname === link.href ? "text-brand-600" : ""
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-brand-200 hover:text-brand-600 md:inline-flex"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-500"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
