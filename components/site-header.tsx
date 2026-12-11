"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#335f92] text-white shadow-md">
      <nav className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="SkillKwiz home" onClick={() => setIsMenuOpen(false)}>
          <Image src="/images/logo.png" alt="" width={54} height={42} priority className="h-10 w-[54px] object-contain" />
          <span className="text-2xl font-extrabold tracking-tight text-white sm:text-[28px]">Skill<span className="text-[#f6c648]">Kwiz</span></span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/10 ${pathname === item.href ? "text-[#f6c648]" : "text-white"}`}>
              {item.label}
            </Link>
          ))}
          <Link href="/services" className="ml-3 rounded-full bg-[#f73e5d] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#df2e4d]">Sign Up</Link>
        </div>

        <button className="rounded-md p-2 text-white hover:bg-white/10 md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {isMenuOpen && (
        <div className="border-t border-white/15 bg-[#335f92] px-4 pb-5 pt-2 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className={`rounded-lg px-4 py-3 font-medium hover:bg-white/10 ${pathname === item.href ? "text-[#f6c648]" : "text-white"}`}>{item.label}</Link>
            ))}
            <Link href="/services" onClick={() => setIsMenuOpen(false)} className="mt-2 rounded-full bg-[#f73e5d] px-5 py-3 text-center font-bold text-white">Sign Up</Link>
          </div>
        </div>
      )}
    </header>
  );
}
