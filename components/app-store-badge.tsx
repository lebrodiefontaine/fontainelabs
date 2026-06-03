import Link from "next/link"

interface AppStoreBadgeProps {
  href: string
  className?: string
}

export function AppStoreBadge({ href, className = "" }: AppStoreBadgeProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md ${className}`}
    >
      Download on the App Store
    </Link>
  )
}
