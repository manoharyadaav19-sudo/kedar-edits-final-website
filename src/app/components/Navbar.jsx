"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { BRAND, NAV_SECTIONS } from "../lib/constants";

const PROFILE_ITEMS = [
  {
    id: "profile",
    label: "My Profile",
    href: "#my-profile",
    icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  },
  {
    id: "reviews",
    label: "My Reviews",
    href: "#reviews-write",
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  },
];

function ThemeIcon({ darkMode }) {
  if (darkMode) {
    return (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    );
  }

  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  );
}

export default function Navbar({
  darkMode,
  onToggleDarkMode,
  onOpenAuth,
  activeSection,
}) {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const displayName =
    user?.displayName || user?.email?.split("@")[0] || "Account";

  const handleProfileNavigate = (href) => {
    setProfileOpen(false);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/85 backdrop-blur-2xl">
      <div className="section-container px-2 sm:px-4 lg:px-6">
        <div className="flex h-[76px] items-center justify-between gap-4 lg:h-[84px]">
          <Link href="/" className="group flex shrink-0 items-center gap-3.5">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-brand/20 opacity-0 blur-md transition-opacity group-hover:opacity-100" />
              <Image
                src={BRAND.logo}
                alt={BRAND.name}
                width={90}
                height={90}
                className="relative h-20 w-20 rounded-xl shadow-md shadow-brand/25 lg:h-18 lg:w-18"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-2xl font-extrabold tracking-tight text-foreground lg:text-2xl">
                {BRAND.name}
              </p>
              <p className="text-base font-medium leading-snug text-muted">
                {BRAND.taglineLine1}
                <br />
                {BRAND.taglineLine2}
              </p>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                {BRAND.experience}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_SECTIONS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "text-brand"
                      : "text-foreground/70 hover:bg-surface hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-4 -bottom-[22px] h-0.5 rounded-full bg-brand" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground/70 transition-all hover:border-brand/30 hover:bg-surface hover:text-brand sm:flex"
              aria-label="Instagram"
            >
              <Image
                src="/icons/instagram.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 dark:invert"
              />
            </a>

            <a
              href={BRAND.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#25D366] transition-all hover:bg-[#25D366] hover:text-white sm:flex"
              aria-label="WhatsApp"
            >
              <Image
                src="/icons/whatsapp.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
              />
            </a>

            <button
              type="button"
              onClick={onToggleDarkMode}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground/80 transition-all hover:border-brand/30 hover:bg-surface hover:text-brand"
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              <ThemeIcon darkMode={darkMode} />
            </button>

            {!user ? (
              <div className="hidden items-center gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => window.location.href = "/auth"}
                  className="btn-outline px-5 py-2.5"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => window.location.href = "/auth"}
                  className="btn-primary px-5 py-2.5"
                >
                  Sign Up
                </button>
              </div>
            ) : (
              <div className="relative hidden md:block" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 rounded-xl border border-brand/20 bg-brand/10 py-2 pl-2 pr-3.5 text-sm font-semibold text-brand transition-all hover:border-brand/40 hover:bg-brand/15"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-xs font-bold uppercase text-white">
                    {displayName.charAt(0)}
                  </span>
                  <span className="max-w-[110px] truncate">{displayName}</span>
                  <svg
                    className={`h-4 w-4 transition-transform ${profileOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {profileOpen && (
                  <div className="glass-panel animate-scale-in absolute right-0 top-full mt-3 w-64 overflow-hidden">
                    <div className="border-b border-border/60 bg-surface/40 px-4 py-4">
                      <p className="truncate text-sm font-bold">{displayName}</p>
                      <p className="truncate text-xs text-muted">{user.email}</p>
                    </div>
                    <div className="p-2">
                      {PROFILE_ITEMS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground/80 transition-colors hover:bg-surface hover:text-brand"
                          onClick={() => handleProfileNavigate(item.href)}
                        >
                          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={item.icon} />
                          </svg>
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-border/60 p-2">
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600/10 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-600 hover:text-white dark:text-red-400"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="animate-fade-in border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
          <nav className="section-container space-y-1 px-4 py-4 sm:px-6">
            {NAV_SECTIONS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-brand/10 text-brand"
                      : "text-foreground/80 hover:bg-surface"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-brand" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="section-container flex gap-3 border-t border-border px-4 py-4 sm:px-6">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex-1 text-center"
            >
              Instagram
            </a>
            <a
              href={BRAND.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp flex-1 text-center"
            >
              WhatsApp
            </a>
          </div>

          {!user ? (
            <div className="section-container flex gap-2 px-4 pb-5 sm:px-6">
              <button
                type="button"
                onClick={() => {
                  onOpenAuth("login");
                  setMobileOpen(false);
                }}
                className="btn-outline flex-1"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenAuth("signup");
                  setMobileOpen(false);
                }}
                className="btn-primary flex-1"
              >
                Sign Up
              </button>
            </div>
          ) : (
            <div className="section-container space-y-1 border-t border-border px-4 pb-5 pt-4 sm:px-6">
              <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-muted">
                {user.email}
              </p>
              {PROFILE_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-surface"
                  onClick={() => handleProfileNavigate(item.href)}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="mt-2 w-full rounded-xl bg-red-600/10 px-3 py-2.5 text-sm font-semibold text-red-600 dark:text-red-400"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
