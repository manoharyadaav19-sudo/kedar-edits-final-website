import Image from "next/image";
import Link from "next/link";
import { BRAND, NAV_SECTIONS } from "../lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-card">
      <div className="section-container px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-start gap-4">
              <Image
                src={BRAND.logo}
                alt={BRAND.name}
                width={56}
                height={56}
                className="h-14 w-14 rounded-xl shadow-lg shadow-brand/20"
              />
              <div>
                <p className="text-xl font-extrabold tracking-tight">{BRAND.name}</p>
                <p className="mt-1 text-sm font-medium leading-snug text-muted">
                  {BRAND.taglineLine1}
                  <br />
                  {BRAND.taglineLine2}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  {BRAND.experience}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              Professional video editing and personal branding services that
              transform raw footage into compelling, conversion-focused content
              for creators, coaches, and real estate professionals.
            </p>
            <div className="mt-7 flex gap-3">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-all hover:border-brand/40 hover:bg-brand hover:text-white hover:shadow-lg hover:shadow-brand/20"
                aria-label="Instagram"
              >
                <Image src="/icons/instagram.svg" alt="" width={20} height={20} className="h-5 w-5 transition-all group-hover:brightness-0 group-hover:invert dark:invert" />
              </a>
              <a
                href={BRAND.whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#25D366] transition-all hover:bg-[#25D366] hover:text-white hover:shadow-lg hover:shadow-[#25D366]/25"
                aria-label="WhatsApp"
              >
                <Image src="/icons/whatsapp.svg" alt="" width={20} height={20} className="h-5 w-5 transition-all group-hover:brightness-0 group-hover:invert" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.15em] text-foreground">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              {NAV_SECTIONS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="text-sm text-muted transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.15em] text-foreground">
              Contact
            </h3>
            <div className="flex flex-col gap-3.5 text-sm">
              <a
                href={BRAND.phoneHref}
                className="text-muted transition-colors hover:text-brand"
              >
                {BRAND.phone}
              </a>
              <a
                href={BRAND.emailHref}
                className="text-muted transition-colors hover:text-brand"
              >
                {BRAND.email}
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-brand"
              >
                @kedaredits_
              </a>
              <a
                href={BRAND.whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/80 pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {year} {BRAND.name}. All Rights Reserved.
          </p>
          <Link
            href="/"
            className="text-sm font-medium text-muted transition-colors hover:text-brand"
          >
            {BRAND.domain}
          </Link>
        </div>
      </div>
    </footer>
  );
}
