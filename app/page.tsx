import Link from "next/link"
import { AppIcon } from "@/components/app-icon"
import { StoreBadge } from "@/components/store-badge"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  const auraPro = {
    appStore: "https://apps.apple.com/us/app/aura-pro-elite-aura-analysis/id6743044971",
  }

  const uniChance = {
    appStore: "https://apps.apple.com/us/app/unichance-admissions-analysis/id6743754137",
    googlePlay: "#", // Placeholder - replace with actual Google Play URL when available
  }

  const linkApp = {
    appStore: "https://apps.apple.com/us/app/link-match-with-anyone/id6745699159",
    googlePlay: "https://play.google.com/store/apps/details?id=com.fontainelabs.link&pcampaignid=web_share",
  }

  const deltaApp = {
    appStore: "https://apps.apple.com/us/app/delta-habit-pivot-table/id6757167919",
  }

  const apps = [
    {
      name: "Aura Pro",
      href: "/aura-pro",
      icon: "aura-pro" as const,
      tagline: "Elite Aura Analysis",
      description:
        "Discover your unique aura signature with advanced facial analysis and reveal meaningful insights about your energy and spiritual alignment.",
      supportHref: "/support-aura-pro",
      privacyHref: "/privacy-policy-aura-pro",
      badges: [{ store: "app-store" as const, href: auraPro.appStore }],
    },
    {
      name: "UniChance",
      href: "/uni-chance",
      icon: "uni-chance" as const,
      tagline: "Admissions Analysis",
      description:
        "Navigate college admissions with confidence using AI-powered insights that estimate your chances across top universities.",
      supportHref: "/support-uni-chance",
      privacyHref: "/privacy-policy-uni-chance",
      badges: [
        { store: "app-store" as const, href: uniChance.appStore },
        { store: "google-play" as const, href: uniChance.googlePlay },
      ],
    },
    {
      name: "Link",
      href: "/link",
      icon: "link" as const,
      tagline: "Match Through Trusted Connections",
      description:
        "A dating app that uses mutual friends to help you create meaningful relationships through trusted social circles.",
      supportHref: "/support-link",
      privacyHref: "/link/privacy",
      badges: [
        { store: "app-store" as const, href: linkApp.appStore },
        { store: "google-play" as const, href: linkApp.googlePlay },
      ],
    },
    {
      name: "Delta",
      href: "/delta",
      icon: "delta" as const,
      tagline: "Habit Tracking",
      description:
        "Track habits, build stronger routines, and stay motivated with clear progress insights designed for consistency.",
      supportHref: "/delta/support",
      privacyHref: "/delta/privacy",
      badges: [{ store: "app-store" as const, href: deltaApp.appStore }],
    },
  ]

  return (
    <div className="min-h-screen text-slate-900">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-10 md:px-6 md:py-14">
        <section className="glass-card overflow-hidden rounded-3xl">
          <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-700 px-6 py-14 text-white md:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-200">Fontaine Labs</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
              Mobile products crafted with clarity, precision, and taste.
            </h1>
            <p className="mt-6 max-w-2xl text-base text-blue-100 md:text-lg">
              We design and build consumer apps that help people improve everyday decisions, routines, and
              relationships through intuitive product experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#apps"
                className="inline-flex items-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-transform hover:-translate-y-0.5"
              >
                Explore Apps
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/70"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        <section id="apps" className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">Our Apps</h2>
            <p className="text-slate-600">Products built to be simple, useful, and beautifully executed.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {apps.map((app) => (
              <article
                key={app.name}
                className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/10"
              >
                <div className="flex items-start gap-4">
                  <AppIcon app={app.icon} size="lg" className="shrink-0" />
                  <div className="space-y-1">
                    <Link href={app.href} className="text-xl font-semibold tracking-tight text-slate-900">
                      {app.name}
                    </Link>
                    <div className="text-sm font-medium text-blue-700">{app.tagline}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{app.description}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                  <Link href={app.supportHref} className="text-slate-700">
                    Support
                  </Link>
                  <Link href={app.privacyHref} className="text-slate-700">
                    Privacy Policy
                  </Link>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {app.badges
                    .filter((badge) => badge.href !== "#")
                    .map((badge) => (
                    <StoreBadge key={`${app.name}-${badge.store}`} store={badge.store} href={badge.href} />
                    ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="glass-card rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-semibold tracking-tight">About Fontaine Labs</h2>
          <p>
            Founded with a passion for exceptional mobile experiences, Fontaine Labs LLC creates products that solve
            real user problems while maintaining a high bar for quality and usability. Our team of developers, product
            thinkers, and designers works together to ship apps that feel both elegant and practical.
          </p>
        </section>

        <section id="contact" className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="glass-card rounded-2xl p-6">
            <div className="text-sm font-medium text-slate-500">Email</div>
            <p className="mt-2 text-base font-semibold">founder@fontainelabs.com</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <div className="text-sm font-medium text-slate-500">Business Hours</div>
            <p className="mt-2 text-base font-semibold">Monday - Friday, 9AM - 5PM EST</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <div className="text-sm font-medium text-slate-500">Location</div>
            <p className="mt-2 text-base font-semibold">United States</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
