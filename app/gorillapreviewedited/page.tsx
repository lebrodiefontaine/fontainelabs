import type { Metadata } from "next"
import { Oswald, Montserrat } from "next/font/google"
import {
  Bike,
  Bus,
  Car,
  CarFront,
  Check,
  Clock,
  Dog,
  Footprints,
  HardHat,
  HeartCrack,
  MapPin,
  Menu,
  Phone,
  ShieldAlert,
  Smartphone,
  Star,
  TrafficCone,
  Truck,
  Wine,
} from "lucide-react"
import { ContactForm } from "./contact-form"

const display = Oswald({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display" })
const body = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" })

export const metadata: Metadata = {
  title: "Lubbock Personal Injury Lawyers | The Gorilla Law Firm (Preview)",
  description:
    "Design preview for The Gorilla Law Firm, Lubbock personal injury lawyers serving Northwest Texas and Hobbs, NM.",
  robots: { index: false, follow: false },
}

const LIVE = "https://www.gorillalawfirm.com"
const PHONE = "(806) 744-4477"
const TEL = "tel:+18067444477"

const nav = [
  { label: "Our Attorney", href: "#attorney" },
  { label: "Practice Areas", href: "#practice-areas" },
  { label: "Client Stories", href: "#stories" },
  { label: "Texas Tech", href: "#texas-tech" },
  { label: "Contact", href: "#contact" },
]

const stats = [
  { value: "$500M+", label: "Recovered for the injured" },
  { value: "Since 1994", label: "Protecting the injured" },
  { value: "~30 Years", label: "Of experience" },
  { value: "24/7", label: "Available day or night" },
  { value: "$0", label: "No fee unless we win" },
]

const practiceAreas = [
  { label: "Auto Accidents", href: "/personal-injury/auto-accident-law/", Icon: Car },
  { label: "Truck & Semi Accidents", href: "/personal-injury/truck-and-semi-truck-accident-law/", Icon: Truck },
  { label: "Motorcycle Accidents", href: "/personal-injury/motorcycle-accidents/", Icon: Bike },
  { label: "Drunk Driving Accidents", href: "/personal-injury/auto-accident-law/drunk-driving-accidents/", Icon: Wine },
  { label: "Uber & Lyft Accidents", href: "/personal-injury/uber-lyft-accidents/", Icon: Smartphone },
  { label: "Pedestrian Accidents", href: "/personal-injury/pedestrian-accidents/", Icon: Footprints },
  { label: "Bicycle Accidents", href: "/personal-injury/bicycle-accidents/", Icon: Bike },
  { label: "Bus Accidents", href: "/personal-injury/bus-accidents/", Icon: Bus },
  { label: "Traffic Accidents", href: "/personal-injury/traffic-accident-law/", Icon: TrafficCone },
  { label: "Hit & Run Accidents", href: "/personal-injury/auto-accident-law/hit-run-accidents/", Icon: CarFront },
  { label: "Crashworthiness", href: "/personal-injury/crashworthiness-law/", Icon: ShieldAlert },
  { label: "Animal Bites", href: "/personal-injury/animal-bite-law/", Icon: Dog },
  { label: "Workers' Compensation", href: "/personal-injury/workers-compensation-law/", Icon: HardHat },
  { label: "Wrongful Death", href: "/personal-injury/wrongful-death-law/", Icon: HeartCrack },
]

const reviews = [
  {
    title: "Saying “I would recommend Davis” is an understatement.",
    body: "I wouldn't consider using another attorney for myself or a loved one if ever in this situation again. THANK YOU Davis for taking such good care of my wife and our family during such a difficult time.",
  },
  {
    title: "Go to the Gorilla.",
    body: "The best lawyer to go to in Lubbock for resolving a car accident is The Gorilla Law Firm...you won't be disappointed!",
  },
  {
    title: "One of the best law firms in Lubbock.",
    body: "A year ago I got into a car crash with a drunk driver and I received my settlement in a timely manner.",
  },
]

const offices = [
  {
    city: "Lubbock Office",
    lines: ["1220 Avenue K", "Lubbock, TX 79401"],
    map: "https://www.google.com/maps/search/?api=1&query=1220+Avenue+K+Lubbock+TX+79401",
  },
  {
    city: "Hobbs Office",
    lines: ["3130 N Grimes St A", "Hobbs, NM 88240"],
    map: "https://www.google.com/maps/search/?api=1&query=3130+N+Grimes+St+Hobbs+NM+88240",
  },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c8102e]">{children}</p>
}

function Cta({ href = "#contact", children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`${className} inline-flex items-center justify-center gap-2 rounded-full bg-[#c8102e] px-8 py-4 font-display text-lg uppercase tracking-wider text-white shadow-[0_10px_30px_-10px_rgba(200,16,46,0.8)] transition hover:-translate-y-0.5 hover:bg-[#a50d26]`}
    >
      {children}
    </a>
  )
}

export default function GorillaPreviewEdited() {
  return (
    <div
      className={`gorilla ${display.variable} ${body.variable} min-h-screen bg-[#0b0b0b] pb-[72px] text-white md:pb-0 [font-family:var(--font-body)] [&_.font-display]:[font-family:var(--font-display)]`}
    >
      {/* ---------- Header ---------- */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-2 sm:px-6">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="The Gorilla Law Firm home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gorillapreviewedited/logo.webp" alt="The Gorilla Law Firm" className="h-14 w-14 object-contain sm:h-20 sm:w-20" />
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-xl uppercase tracking-wide">The Gorilla Law Firm</span>
              <span className="block text-[11px] uppercase tracking-[0.25em] text-white/55">Davis W. Smith, PC</span>
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-[13px] font-semibold uppercase tracking-wider text-white/80 transition hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href={TEL}
            className="ml-auto hidden flex-col items-end border-l border-white/15 pl-6 text-right md:flex lg:ml-0"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">Free Consultation</span>
            <span className="font-display text-3xl leading-none">{PHONE}</span>
            <span className="text-[11px] text-[#ff4d67]">No fee unless we win your case.</span>
          </a>

          <details className="relative ml-auto md:ml-0 lg:hidden">
            <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full border border-white/20 [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <Menu className="h-5 w-5" />
            </summary>
            <div className="absolute right-0 mt-3 w-56 rounded-xl border border-white/10 bg-black p-2 shadow-2xl">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="block rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-wider text-white/85 hover:bg-white/10">
                  {n.label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative isolate overflow-hidden">
          <div className="relative h-[300px] sm:h-[440px] lg:absolute lg:inset-y-0 lg:left-0 lg:-z-20 lg:h-full lg:w-[64%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/gorillapreviewedited/hero.jpg"
              alt="Attorney Davis W. Smith with the Gorilla"
              className="h-full w-full object-cover object-[50%_20%] lg:object-[56%_center]"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0b0b] to-transparent lg:hidden" />
          </div>
          <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-transparent via-black/20 via-45% to-black to-70% lg:block" />
          <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-gradient-to-t from-[#0b0b0b] to-transparent lg:block" />

          <div className="relative mx-auto -mt-10 grid max-w-7xl items-center px-4 pb-12 sm:px-6 lg:mt-0 lg:min-h-[640px] lg:grid-cols-2 lg:py-28">
            <div className="hidden lg:block" />
            <div>
              <ul className="mb-5 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-wider text-white/85 sm:mb-6 sm:gap-x-4 sm:text-xs">
                {["Veteran Owned & Operated", "Protecting the Injured Since 1994", "Texas Tech Corporate Partner"].map((t, i) => (
                  <li key={t} className="flex items-center gap-4 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                    {i > 0 && <span className="hidden h-3 w-px bg-white/40 sm:block" />}
                    {t}
                  </li>
                ))}
              </ul>
              <h1 className="font-display text-[3.4rem] font-bold uppercase leading-[0.92] sm:text-7xl xl:text-8xl">
                <span className="text-[#c8102e]">Injured?</span>
                <br />
                Get the Gorilla.
              </h1>
              <p className="mt-5 max-w-xl text-base text-white/85 sm:mt-6 sm:text-xl">
                Over <strong className="text-white">$500 Million recovered</strong> for the injured in North Texas and New
                Mexico. No-nonsense, no-backdown representation from a former Marine who fights to win.
              </p>
              <div className="mt-7 grid gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:gap-5">
                <Cta className="w-full sm:w-auto">
                  <span className="sm:hidden">Free consultation</span>
                  <span className="hidden sm:inline">Book your free consultation now</span>
                </Cta>
                <a href={TEL} className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-3 font-display text-2xl tracking-wide hover:text-[#ff4d67] sm:justify-start sm:border-0 sm:py-0">
                  <Phone className="h-5 w-5 text-[#c8102e]" /> {PHONE}
                </a>
              </div>

              <div className="mt-8 flex items-center justify-center gap-5 sm:mt-12 sm:justify-start">
                {/* eslint-disable @next/next/no-img-element */}
                <img src="/gorillapreviewedited/mdaf.png" alt="Million Dollar Advocates Forum" className="h-14 w-14 sm:h-20 sm:w-20" />
                <img src="/gorillapreviewedited/mmdaf.png" alt="Multi-Million Dollar Advocates Forum" className="h-14 w-14 sm:h-20 sm:w-20" />
                <img src="/gorillapreviewedited/ttu-partner.png" alt="Texas Tech Corporate Partner" className="h-14 w-auto sm:h-20" />
                {/* eslint-enable @next/next/no-img-element */}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Texas Tech partner banner ---------- */}
        <section id="texas-tech" className="relative overflow-hidden border-y border-[#c8102e]/60 bg-gradient-to-r from-[#7a0a1c] via-[#c8102e] to-[#7a0a1c]">
          <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(135deg,transparent_0_18px,rgba(0,0,0,0.6)_18px_20px)]" />
          <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 md:py-8">
            <h2 className="font-display text-2xl font-bold uppercase leading-none sm:text-4xl lg:text-5xl">
              Official Corporate Partner
              <span className="block text-black">of Texas Tech</span>
            </h2>
            <div className="flex shrink-0 items-center gap-2 sm:gap-6">
              {/* eslint-disable @next/next/no-img-element */}
              <img src="/gorillapreviewedited/logo.webp" alt="The Gorilla Law Firm" className="hidden h-24 w-24 object-contain drop-shadow-xl sm:block sm:h-28 sm:w-28" />
              <span className="hidden font-display text-4xl text-white/80 sm:inline">×</span>
              <span className="rounded-lg bg-white p-1.5 shadow-xl sm:p-2">
                <img src="/gorillapreviewedited/ttu-partner.png" alt="Texas Tech Corporate Partner" className="h-16 w-auto sm:h-24" />
              </span>
              {/* eslint-enable @next/next/no-img-element */}
            </div>
            <p className="hidden max-w-xs font-display text-2xl uppercase leading-tight text-white/90 lg:block">Proudly Lubbock. Proudly Red Raider country.</p>
          </div>
        </section>

        {/* ---------- Stats strip ---------- */}
        <section className="border-b border-white/10 bg-[#0b0b0b]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 md:grid-cols-5 md:gap-0 md:divide-x md:divide-white/10 md:bg-transparent md:px-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#0b0b0b] px-2 py-5 text-center last:col-span-2 md:last:col-span-1 md:py-8">
                <p className="font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">{s.value}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/55 sm:text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Attorney ---------- */}
        <section id="attorney" className="relative overflow-hidden bg-gradient-to-b from-[#0b0b0b] to-[#161616] py-16 sm:py-24">
          <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#c8102e]/10 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
            <div className="relative mx-auto w-full max-w-[280px] sm:max-w-md">
              <div className="absolute -inset-3 rounded-2xl border border-[#c8102e]/50" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/gorillapreviewedited/davis.jpg" alt="Attorney Davis W. Smith" className="relative aspect-square w-full rounded-xl object-cover" />
              <div className="absolute -bottom-6 left-1/2 w-max -translate-x-1/2 rounded-lg bg-[#c8102e] px-4 py-2.5 shadow-xl sm:left-6 sm:translate-x-0 sm:px-5 sm:py-3">
                <p className="font-display text-xl uppercase leading-none sm:text-2xl">Former U.S. Marine</p>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-white/80">Veteran owned &amp; operated</p>
              </div>
            </div>
            <div>
              <Eyebrow>Founding Attorney</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none sm:text-6xl">Davis W. Smith</h2>
              <p className="mt-2 font-display text-2xl uppercase text-[#ff4d67]">The Gorilla in your corner</p>
              <ul className="mt-8 space-y-3">
                {[
                  "Close to 30 years of experience fighting for the injured",
                  "Former Marine and Brazilian Jiu-Jitsu expert",
                  "Over $500 million recovered for clients",
                  "Available around the clock — day or night",
                  "Will visit you in the hospital or at home",
                  "No fee unless we win your case",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-white/85">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#c8102e]" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8 hidden max-w-xl text-white/70 sm:block">
                When you schedule a free consultation, one of our attorneys will meet with you to talk about your options and
                the best course of action. We&apos;ll work hard for the results you deserve. If you don&apos;t win your case,
                we&apos;ll charge you absolutely nothing.
              </p>
              <div className="mt-8">
                <Cta className="w-full sm:w-auto">Talk to Davis today</Cta>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Get Gorillafied (team / values) ---------- */}
        <section className="relative isolate overflow-hidden py-16 sm:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/gorillapreviewedited/crash.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0b0b] via-[#0b0b0b]/90 to-[#0b0b0b]/70" />
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2">
            <div>
              <Eyebrow>Don&apos;t be a victim twice</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none sm:text-6xl">
                Get <span className="text-[#c8102e]">Gorillafied.</span>
              </h2>
              <p className="mt-5 text-base text-white/80 sm:mt-6 sm:text-lg">
                Our firm is not known as The Gorilla Law Firm for nothing. We are known for our no-nonsense, no-backdown,
                aggressive representation, both at the negotiation table and in court.
              </p>
            </div>
            <div className="space-y-5 text-white/75">
              <p className="hidden sm:block">
                Suffering serious injuries in an accident due to someone else&apos;s negligence can victimize you in many
                ways: physical pain, skyrocketing medical expenses, property damage, lost wages, and emotional trauma.
              </p>
              <p className="hidden sm:block">
                Then the insurance company may try to shift the blame to you, deny any wrongdoing, or give you the runaround.
                Their adjusters work for them, not you, and their goal is to pay out as little as possible.
              </p>
              <p className="font-semibold text-white">
                You need someone who knows how to stand up against large corporate interests and maximize your compensation.
                That&apos;s the Gorilla.
              </p>
            </div>
          </div>
          <div className="mx-auto mt-10 grid max-w-7xl gap-3 px-4 sm:mt-14 sm:grid-cols-3 sm:gap-4 sm:px-6">
            {[
              { t: "Step-by-step support", d: "We handle the insurers, paperwork, and deadlines while you focus on healing." },
              { t: "Local representation", d: "Offices in Lubbock and Hobbs, serving Northwest Texas and Southeast New Mexico." },
              { t: "Committed to you", d: "We level the playing field against large corporate interests and the insurers behind them." },
            ].map((c) => (
              <div key={c.t} className="rounded-xl border border-white/10 bg-black/50 p-5 backdrop-blur sm:p-6">
                <p className="font-display text-xl uppercase sm:text-2xl">{c.t}</p>
                <p className="mt-2 text-sm text-white/65">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Practice areas ---------- */}
        <section id="practice-areas" className="bg-[#f4f2f2] py-16 text-[#111] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end md:gap-6">
              <div>
                <Eyebrow>Practice Areas</Eyebrow>
                <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none sm:text-6xl">Types of cases we handle</h2>
              </div>
              <p className="max-w-md text-sm text-[#444] sm:text-base">
                Auto, motorcycle, truck, or any other accident, or the loss of a loved one. If you were hurt by someone
                else&apos;s negligence, we&apos;ll fight for every dollar you&apos;re owed.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-2 sm:mt-12 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-7">
              {practiceAreas.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={LIVE + href}
                  className="group flex items-center gap-2.5 rounded-xl border border-black/5 bg-white p-2.5 text-left shadow-sm sm:flex-col sm:gap-3 sm:p-6 sm:text-center transition hover:-translate-y-1 hover:border-[#c8102e] hover:shadow-lg"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#111] text-white transition group-hover:bg-[#c8102e] sm:h-14 sm:w-14">
                    <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
                  </span>
                  <span className="font-display text-[15px] uppercase leading-tight sm:text-lg">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Client stories ---------- */}
        <section id="stories" className="bg-[#0b0b0b] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center">
              <Eyebrow>Client Stories</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none sm:text-6xl">Hear it from the people we fought for</h2>
            </div>
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-stretch gap-8 sm:mt-14 lg:grid-cols-[1.3fr_1fr]">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                <video
                  className="aspect-video w-full bg-black"
                  controls
                  preload="none"
                  poster={`${LIVE}/media/thumbs/vt_flair-spot.jpg`}
                  src={`${LIVE}/media/2022_gorilla_law_firm_super_bowl_spot_feat._ric_flair.720p).mp4`}
                />
                <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                  <div>
                    <p className="font-display text-xl uppercase sm:text-2xl">As seen on TV</p>
                    <p className="text-sm text-white/60">Our 2022 Super Bowl spot featuring Ric Flair</p>
                  </div>
                  <a href={`${LIVE}/videos/commercials/`} className="shrink-0 text-xs font-semibold uppercase tracking-widest text-[#ff4d67] hover:text-white">
                    All videos →
                  </a>
                </div>
              </div>
              <div className="flex min-w-0 flex-col gap-4">
                <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-1 lg:flex-col lg:gap-4 lg:overflow-visible">
                {reviews.map((r) => (
                  <figure key={r.title} className="w-[82%] shrink-0 snap-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#1a1a1a] to-[#111] p-5 sm:w-[60%] sm:p-6 lg:w-auto lg:flex-1 lg:shrink">
                    <div className="flex gap-1 text-[#c8102e]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-3">
                      <p className="font-display text-xl uppercase leading-tight">{r.title}</p>
                      <p className="mt-2 text-sm text-white/70">{r.body}</p>
                    </blockquote>
                  </figure>
                ))}
                </div>
                <a href={`${LIVE}/testimonials/`} className="self-start text-xs font-semibold uppercase tracking-widest text-[#ff4d67] hover:text-white">
                  Read more reviews →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Community ---------- */}
        <section className="relative isolate overflow-hidden px-4 py-16 sm:py-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/gorillapreviewedited/lubbock.jpg" alt="Downtown Lubbock, Texas" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-black/55" />
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-black/80 px-6 py-10 text-center backdrop-blur sm:px-8 sm:py-12">
            <h2 className="font-display text-3xl font-bold uppercase sm:text-5xl">Rooted in West Texas</h2>
            <p className="mt-4 text-white/75">
              From Lubbock to Hobbs, we&apos;re proud to serve our neighbors, and proud to stand behind Texas Tech as a
              corporate partner. When you hire the Gorilla, you hire a local team that&apos;s here for the long haul.
            </p>
            <div className="mt-8">
              <Cta className="w-full sm:w-auto">Get your free consultation</Cta>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="bg-gradient-to-b from-[#161616] to-black py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:gap-14 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Eyebrow>Have you been injured?</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none sm:text-6xl">
                Don&apos;t wait. <span className="text-[#c8102e]">Get the Gorilla.</span>
              </h2>
              <p className="mt-5 text-white/70">
                Start with a free consultation. Call or text us any time, or send a message and we&apos;ll get right back to
                you.
              </p>
              <a href={TEL} className="mt-6 inline-flex items-center gap-3 font-display text-3xl hover:text-[#ff4d67] sm:mt-8 sm:text-4xl">
                <Phone className="h-6 w-6 text-[#c8102e] sm:h-7 sm:w-7" /> {PHONE}
              </a>
              <p className="mt-1 flex items-center gap-2 text-sm text-white/55">
                <Clock className="h-4 w-4" /> Call or text today: available day or night
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6">
                {offices.map((o) => (
                  <div key={o.city} className="rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
                    <p className="font-display text-lg uppercase sm:text-xl">{o.city}</p>
                    <p className="mt-2 text-xs text-white/70 sm:text-sm">
                      {o.lines.map((l) => (
                        <span key={l} className="block">{l}</span>
                      ))}
                    </p>
                    <a href={o.map} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-[#ff4d67] hover:text-white">
                      <MapPin className="h-3.5 w-3.5" /> Directions
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-10">
              <p className="mb-5 font-display text-2xl uppercase sm:mb-6 sm:text-3xl">Fill out the form to get started</p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-white/10 bg-black py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:gap-8">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/gorillapreviewedited/logo.webp" alt="The Gorilla Law Firm" className="h-16 w-16 object-contain sm:h-20 sm:w-20" />
              <div>
                <p className="font-display text-2xl uppercase">The Gorilla Law Firm</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 sm:text-xs sm:tracking-[0.25em]">Davis W. Smith, PC · Lubbock · Hobbs</p>
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-widest text-white/60" aria-label="Footer">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="hover:text-white">{n.label}</a>
              ))}
              <a href="https://www.facebook.com/gorillalawfirm/" className="hover:text-white">Facebook</a>
              <a href="https://www.instagram.com/gorillalawfirm/" className="hover:text-white">Instagram</a>
            </nav>
          </div>
          <p className="mt-10 text-[11px] leading-relaxed text-white/40">
            The information on this website is for general information purposes only. Nothing on this site should be taken as
            legal advice for any individual case or situation. This information is not intended to create, and receipt or
            viewing does not constitute, an attorney-client relationship.
          </p>
          <p className="mt-3 text-[11px] text-white/30">© 2026 The Gorilla Law Firm. Design preview by Fontaine Labs.</p>
        </div>
      </footer>
      {/* ---------- Mobile action bar ---------- */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-white/10 bg-black/95 p-2.5 backdrop-blur md:hidden [padding-bottom:max(0.625rem,env(safe-area-inset-bottom))]">
        <a href={TEL} className="flex items-center justify-center gap-2 rounded-full bg-[#c8102e] py-3 font-display text-lg uppercase tracking-wider">
          <Phone className="h-4 w-4" /> Call now
        </a>
        <a href="#contact" className="flex items-center justify-center rounded-full border border-white/25 py-3 font-display text-lg uppercase tracking-wider">
          Free case review
        </a>
      </div>
      <style>{`:where(.gorilla) a{color:inherit} :where(.gorilla) a:hover{color:inherit} html{scroll-behavior:smooth} #attorney,#practice-areas,#stories,#contact,#texas-tech{scroll-margin-top:80px}`}</style>
    </div>
  )
}
