"use client"

import { useState, type FormEvent } from "react"

const field =
  "w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-[#c8102e] focus:bg-white/10"

export function ContactForm() {
  const [sent, setSent] = useState(false)

  // Preview only: no backend is wired up yet.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-white/10 bg-black/60 p-8 text-center">
        <p className="font-display text-3xl uppercase text-white">Message received (preview)</p>
        <p className="mt-3 text-sm text-white/70">
          This is a design preview, so the form isn&apos;t connected yet. Call{" "}
          <a href="tel:+18067444477" className="font-semibold text-white underline">
            (806) 744-4477
          </a>{" "}
          to talk to the Gorilla now.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="sr-only" htmlFor="g-first">First name</label>
      <input id="g-first" className={field} placeholder="First name" required />
      <label className="sr-only" htmlFor="g-last">Last name</label>
      <input id="g-last" className={field} placeholder="Last name" required />
      <label className="sr-only" htmlFor="g-phone">Phone</label>
      <input id="g-phone" className={field} placeholder="Phone" type="tel" required />
      <label className="sr-only" htmlFor="g-email">Email</label>
      <input id="g-email" className={field} placeholder="Email" type="email" />
      <label className="sr-only" htmlFor="g-type">Are you a new client?</label>
      <select id="g-type" className={`${field} sm:col-span-2`} defaultValue="">
        <option value="" disabled className="text-black">Are you a new client?</option>
        <option className="text-black">Yes, I am a potential new client</option>
        <option className="text-black">No, I&apos;m a current existing client</option>
        <option className="text-black">I&apos;m neither</option>
      </select>
      <label className="sr-only" htmlFor="g-msg">How can we help you?</label>
      <textarea id="g-msg" className={`${field} min-h-[120px] sm:col-span-2`} placeholder="How can we help you?" />
      <button
        type="submit"
        className="sm:col-span-2 rounded-md bg-[#c8102e] px-6 py-4 font-display text-xl uppercase tracking-wider text-white transition hover:bg-[#a50d26]"
      >
        Get the Gorilla
      </button>
      <p className="sm:col-span-2 text-[11px] leading-relaxed text-white/45">
        By submitting, you agree to receive text messages from The Gorilla Law Firm at the number provided, including
        those related to your inquiry, follow-ups, and review requests, via automated technology. Consent is not a
        condition of purchase. Msg &amp; data rates may apply. Msg frequency may vary. Reply STOP to cancel or HELP for
        assistance.
      </p>
    </form>
  )
}
