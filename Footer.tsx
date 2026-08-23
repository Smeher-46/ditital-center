import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle, Download } from 'lucide-react'
import Logo from './Logo'

const SERVICE_LINKS = [
  'Printing & Photocopying', 'Color Printing & Scanning', 'Binding & Lamination',
  'CV & Document Formatting', 'Thesis & Project Printing', 'Graphic Design',
]

const COMPANY_LINKS = [
  { href: '#overview', label: 'Business Overview' },
  { href: '#dashboard', label: 'Financial Dashboard' },
  { href: '#roadmap', label: 'Growth Roadmap' },
  { href: '#risk', label: 'Risk Management' },
  { href: '#about', label: 'About Us' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.15]" />
      <div className="container container-px relative py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5 font-display text-lg font-semibold text-white">
              <Logo size={36} />
              Dire Print<span className="text-gold-400"> & Digital</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              A technology-enabled printing and digital services center in Dire Dawa —
              built to be fast, professional, affordable, secure, and digital from day one.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent-400/50 hover:text-accent-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s} className="text-sm text-white/50">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-3">
              {COMPANY_LINKS.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="text-sm text-white/50 transition-colors hover:text-accent-300">
                    {c.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/business-plan.pdf" download className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-400 hover:text-gold-300">
                  <Download className="h-3.5 w-3.5" /> Business Plan (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Visit Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/50">
              <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> Sabian Road area, Dire Dawa, Ethiopia</li>
              <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> +251 9XX XXX XXX</li>
              <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> hello@direprintdigital.et</li>
              <li className="flex gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> Mon–Sat, 8:00 AM – 8:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Dire Print & Digital Center. All rights reserved.</p>
          <p>Financial figures throughout this site are illustrative planning estimates, not guarantees.</p>
        </div>
      </div>
    </footer>
  )
}
