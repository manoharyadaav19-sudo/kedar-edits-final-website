import Image from "next/image";
import { BRAND } from "../lib/constants";
import HeroEditorImage from "./HeroEditorImage";

export default function Hero() {
  return (
    <section className="relative overflow-hidden section-padding pb-20 pt-8 lg:pb-32 lg:pt-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-brand/5 blur-3xl" />
      </div>

      <div className="section-container relative">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="animate-fade-in-up order-2 max-w-2xl lg:order-1">

            <h1 className="mt-2 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-4xl xl:text-5xl">
              Turning Clips
              <br />
              <span className="bg-gradient-to-r from-brand via-brand-light to-emerald-300 bg-clip-text text-transparent">
                Into Masterpieces
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Cinematic edits for real estate, personal branding, and talking
              head content — crafted to elevate your brand and convert viewers
              into clients.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#video-editing" className="btn-primary px-8 py-4 text-base">
                View My Work
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href={BRAND.whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-8 py-4 text-base"
              >
                Book On WhatsApp
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-border/80 pt-10 sm:gap-10">
              {[
                { value: "100+", label: "Projects Delivered" },
                { value: "4+", label: "Years Experience" },
                { value: "48h", label: "Fast Turnaround" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-extrabold text-foreground sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-in relative order-1 lg:order-2 lg:pl-2 -mt-6">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-brand/30 via-brand/10 to-transparent blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-[var(--shadow-xl)] ring-1 ring-brand/10">
              <div className="relative aspect-[4/3] w-full scale-110">
                <HeroEditorImage />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                  <div className="flex items-center gap-3">
                    <Image
                      src={BRAND.logo}
                      alt={BRAND.name}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-xl shadow-lg shadow-brand/30"
                    />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
                        {BRAND.name} Studio
                      </p>
                      <p className="mt-0.5 text-base font-bold text-white sm:text-lg">
                        Where raw footage becomes premium content
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
