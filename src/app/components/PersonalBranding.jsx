import { BRAND } from "../lib/constants";

const SERVICES = [
  {
    title: "Brand Storytelling",
    description:
      "Craft a compelling narrative that positions you as the authority in your niche.",
    icon: "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z",
  },
  {
    title: "Social Media Presence",
    description:
      "Consistent, scroll-stopping content designed for Instagram, YouTube, and LinkedIn.",
    icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
  },
  {
    title: "Authority Positioning",
    description:
      "Polished visuals and messaging that build trust and attract premium clients.",
    icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
  },
  {
    title: "Content Strategy",
    description:
      "A clear content roadmap so every video serves your growth and conversion goals.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
];

const PROCESS = [
  { step: "01", title: "Discovery Call", detail: "Understand your brand, audience, and goals." },
  { step: "02", title: "Content Blueprint", detail: "Define your visual identity and content pillars." },
  { step: "03", title: "Premium Production", detail: "Edit, polish, and deliver content that converts." },
];

export default function PersonalBranding() {
  return (
    <section
      id="personal-branding"
      className="section-padding scroll-mt-28"
    >
      <div className="section-container">
        <div className="card-premium overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="relative bg-gradient-to-br from-brand/10 via-brand/5 to-transparent p-8 sm:p-12 lg:p-14">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl" />

              <p className="section-eyebrow">Personal Branding</p>
              <h2 className="section-heading mt-5">
                Build a Brand
                <br />
                <span className="text-brand">People Remember</span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                Your personal brand is your most valuable asset. We help coaches,
                creators, and entrepreneurs stand out with premium content that
                builds authority and drives real business results.
              </p>

              <div className="mt-10 space-y-6">
                {PROCESS.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-bold">{item.title}</p>
                      <p className="mt-1 text-sm text-muted">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={BRAND.whatsappMessage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-8 py-4"
                >
                  Start Your Brand Journey
                </a>
                <a href="#contact" className="btn-secondary px-8 py-4">
                  Get In Touch
                </a>
              </div>
            </div>

            <div className="border-t border-border bg-card p-8 sm:p-12 lg:border-l lg:border-t-0 lg:p-14">
              <h3 className="text-xl font-bold sm:text-2xl">
                What We Help You Achieve
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                A complete personal branding system — not just videos, but a
                strategic presence that grows your influence.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {SERVICES.map((service) => (
                  <div
                    key={service.title}
                    className="rounded-2xl border border-border bg-surface/50 p-5 transition-all duration-300 hover:border-brand/30 hover:shadow-[var(--shadow-md)]"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={service.icon} />
                      </svg>
                    </div>
                    <h4 className="font-bold">{service.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-brand/20 bg-brand/5 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                  Ready to stand out?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Join creators and entrepreneurs who trust Kedar Edits to
                  elevate their personal brand with cinematic-quality content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
