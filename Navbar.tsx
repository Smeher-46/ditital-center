import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Download, ArrowUpRight } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import Logo from './Logo'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#services', label: 'Services' },
  { href: '#packages', label: 'Packages' },
  { href: '#dashboard', label: 'Financials' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'glass shadow-soft py-3' : 'bg-transparent py-5',
      )}
    >
      <nav className="container container-px flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-display text-[17px] font-semibold tracking-tight text-navy-900 dark:text-white">
          <Logo size={36} />
          Dire Print<span className="text-gold-500 dark:text-gold-400"> & Digital</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[13.5px] font-medium text-navy-600 transition-colors hover:text-accent-600 dark:text-white/65 dark:hover:text-accent-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <a href="#contact" className="btn-primary !px-5 !py-2.5 text-[13px]">
            Get a Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/10 bg-white text-navy-900 dark:border-white/15 dark:bg-white/5 dark:text-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden lg:hidden"
          >
            <div className="glass container container-px mt-3 flex flex-col gap-1 rounded-2xl py-4 shadow-card">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-[15px] font-medium text-navy-700 hover:bg-navy-900/[0.04] dark:text-white/80 dark:hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/business-plan.pdf"
                download
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-3 text-sm font-semibold text-navy-950"
              >
                <Download className="h-4 w-4" /> Download Business Plan
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
