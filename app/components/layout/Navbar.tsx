"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, User, Menu, X } from "lucide-react";

interface DropdownLink {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  dropdown?: DropdownLink[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Academics",
    href: "/academics",
    dropdown: [
      { label: "Curriculum", href: "/academics/curriculum" },
      { label: "Primary Wing", href: "/academics/primary" },
      { label: "Senior Wing", href: "/academics/senior" },
      { label: "Examination Pattern", href: "/academics/examination" },
    ],
  },
  {
    label: "Beyond Academics",
    href: "/beyond-academics",
    dropdown: [
      { label: "Sports", href: "/beyond-academics/sports" },
      { label: "Arts & Music", href: "/beyond-academics/arts-music" },
      { label: "AI & Robotics", href: "/beyond-academics/ai-robotics" },
      { label: "Clubs & Societies", href: "/beyond-academics/clubs" },
    ],
  },
  {
    label: "Infrastructure",
    href: "/infrastructure",
    dropdown: [
      { label: "Classrooms", href: "/infrastructure/classrooms" },
      { label: "Laboratories", href: "/infrastructure/laboratories" },
      { label: "Sports Facilities", href: "/infrastructure/sports" },
      { label: "Boarding", href: "/infrastructure/boarding" },
    ],
  },
  {
    label: "Admission",
    href: "/admission",
    dropdown: [
      { label: "Admission Process", href: "/admission/process" },
      { label: "Fee Structure", href: "/admission/fees" },
      { label: "Download Brochure", href: "/admission/brochure" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openNow = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };

  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/logo.png"
              alt="Pavna School"
              width={140}
              height={40}
              className="h-8 sm:h-10 w-auto"
              priority
            />
          </Link>

          {/* Centered nav links — desktop */}
          <div className="hidden lg:flex flex-1 justify-center">
            <ul className="flex items-center gap-x-7 xl:gap-x-9">
              {navItems.map((item) => {
                const isOpen = openDropdown === item.label;
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.dropdown && openNow(item.label)}
                    onMouseLeave={() => item.dropdown && closeSoon()}
                  >
                    <button
                      onClick={() =>
                        item.dropdown &&
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                      className="flex items-center gap-1 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      {item.dropdown ? (
                        <span>{item.label}</span>
                      ) : (
                        <Link href={item.href}>{item.label}</Link>
                      )}
                      {item.dropdown && (
                        <ChevronDown
                          size={15}
                          className={`text-slate-400 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-indigo-600" : ""
                          }`}
                        />
                      )}
                    </button>

                    {/* Dropdown panel */}
                    {item.dropdown && (
                      <div
                        className={`
                          absolute left-1/2 -translate-x-1/2 top-full pt-3
                          transition-all duration-200 origin-top
                          ${
                            isOpen
                              ? "opacity-100 translate-y-0 pointer-events-auto"
                              : "opacity-0 -translate-y-1 pointer-events-none"
                          }
                        `}
                      >
                        <ul className="min-w-[220px] bg-white rounded-2xl shadow-xl border border-slate-100 py-2 overflow-hidden">
                          {item.dropdown.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                className="block px-5 py-2.5 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Login button — desktop */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              <User size={15} />
              Login
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-indigo-950"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ─────────────────────────── */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out border-t border-slate-100 ${
          mobileOpen ? "max-h-[80vh] overflow-y-auto" : "max-h-0"
        }`}
      >
        <ul className="px-4 sm:px-6 py-3">
          {navItems.map((item) => {
            const isExpanded = mobileExpanded === item.label;
            return (
              <li key={item.label} className="border-b border-slate-50 last:border-0">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 py-3.5 text-sm font-medium text-slate-700"
                  >
                    {item.label}
                  </Link>
                  {item.dropdown && (
                    <button
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : item.label)
                      }
                      className="p-3"
                      aria-label={`Toggle ${item.label} submenu`}
                    >
                      <ChevronDown
                        size={16}
                        className={`text-slate-400 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.dropdown && (
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                      isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="pb-2 pl-4">
                        {item.dropdown.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-2 text-sm text-slate-500"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            );
          })}

          <li className="pt-4 pb-2">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-indigo-600 text-white text-sm font-semibold px-5 py-3 rounded-full"
            >
              <User size={15} />
              Login
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
