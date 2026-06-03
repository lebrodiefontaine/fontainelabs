import Link from "next/link"

interface GooglePlayBadgeProps {
  href: string
  className?: string
}

export function GooglePlayBadge({ href, className = "" }: GooglePlayBadgeProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md ${className}`}
    >
      Get it on Google Play
    </Link>
  )
}
