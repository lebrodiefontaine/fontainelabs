import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-16 w-full border-t border-slate-200 bg-white/80">
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 md:px-6">
        <div>
          <div className="text-base font-semibold text-slate-900">Fontaine Labs LLC</div>
          <p className="mt-2 max-w-xl text-sm text-slate-600">
            Creating thoughtful mobile products that help people build stronger habits, better relationships, and
            smarter decisions.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 text-sm sm:grid-cols-3">
          <div className="space-y-2">
            <div className="font-medium text-slate-900">Apps</div>
            <Link href="/aura-pro" className="block text-slate-600">
              Aura Pro
            </Link>
            <Link href="/uni-chance" className="block text-slate-600">
              UniChance
            </Link>
            <Link href="/link" className="block text-slate-600">
              Link
            </Link>
            <Link href="/delta" className="block text-slate-600">
              Delta
            </Link>
          </div>
          <div className="space-y-2">
            <div className="font-medium text-slate-900">Support</div>
            <Link href="/support-aura-pro" className="block text-slate-600">
              Aura Pro Support
            </Link>
            <Link href="/support-uni-chance" className="block text-slate-600">
              UniChance Support
            </Link>
            <Link href="/link/support" className="block text-slate-600">
              Link Support
            </Link>
            <Link href="/delta/support" className="block text-slate-600">
              Delta Support
            </Link>
          </div>
          <div className="space-y-2">
            <div className="font-medium text-slate-900">Legal</div>
            <Link href="/link/terms" className="block text-slate-600">
              Terms of Service
            </Link>
            <Link href="/link/privacy" className="block text-slate-600">
              Privacy Policy
            </Link>
            <Link href="/link/child-safety" className="block text-slate-600">
              Child Safety Standards
            </Link>
            <Link href="/delta/terms" className="block text-slate-600">
              Delta Terms
            </Link>
            <Link href="/delta/privacy" className="block text-slate-600">
              Delta Privacy
            </Link>
          </div>
        </div>
        <div className="border-t border-slate-200 pt-4 text-xs text-slate-500">
          © 2026 Fontaine Labs LLC. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
