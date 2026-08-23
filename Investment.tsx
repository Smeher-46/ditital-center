import { motion } from 'framer-motion'
import { Printer, Layers, Monitor, Home, Package, Megaphone, ShieldAlert } from 'lucide-react'
import SectionHeading from '../SectionHeading'
import EstimateTag from '../EstimateTag'
import { formatETB } from '@/lib/utils'

const BREAKDOWN = [
  { icon: Printer, label: 'Printers, photocopier & scanner', amount: 95000, note: 'Core production equipment' },
  { icon: Layers, label: 'Binding & lamination machines', amount: 30000, note: 'Spiral, comb & thermal binding' },
  { icon: Monitor, label: 'Computers & design software', amount: 35000, note: '2 workstations + licenses' },
  { icon: Home, label: 'Shop setup & furnishing', amount: 40000, note: 'Counter, shelving, signage' },
  { icon: Package, label: 'Initial materials & consumables', amount: 25000, note: 'Paper, toner, ink, laminate' },
  { icon: Megaphone, label: 'Marketing & launch', amount: 12000, note: 'Signage, social media, flyers' },
  { icon: ShieldAlert, label: 'Contingency reserve', amount: 13000, note: 'Buffer for early operations' },
]

const TOTAL = BREAKDOWN.reduce((sum, item) => sum + item.amount, 0)

export default function Investment() {
  return (
    <section id="investment" className="section">
      <div className="container container-px">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Startup Investment"
            title="Where the ETB 250,000 recommended capital goes"
            description="Startup capital ranges from ETB 200,000–300,000; ETB 250,000 is the recommended, balanced scenario used throughout this plan."
          />
          <EstimateTag />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Total card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-navy-950 p-8 text-white shadow-card"
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.15]" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-300">Recommended Startup Capital</p>
              <p className="stat-mono mt-4 text-5xl font-bold tracking-tight">
                ETB {formatETB(TOTAL)}
              </p>
              <p className="mt-3 text-sm text-white/50">
                Allocated across equipment, setup, materials, marketing, and a contingency buffer.
              </p>
            </div>
            <div className="relative mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="stat-mono text-xl font-semibold text-accent-300">ETB 200K</p>
                <p className="text-[11px] text-white/45">Lean minimum scenario</p>
              </div>
              <div>
                <p className="stat-mono text-xl font-semibold text-accent-300">ETB 300K</p>
                <p className="text-[11px] text-white/45">Fully-equipped scenario</p>
              </div>
            </div>
          </motion.div>

          {/* Breakdown list */}
          <div className="space-y-3">
            {BREAKDOWN.map((item, i) => {
              const pct = Math.round((item.amount / TOTAL) * 100)
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="card flex items-center gap-4 p-4 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-300">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <p className="text-[14px] font-semibold text-navy-900 dark:text-white">{item.label}</p>
                      <p className="stat-mono text-[14px] font-semibold text-navy-900 dark:text-white">
                        ETB {formatETB(item.amount)}
                      </p>
                    </div>
                    <p className="text-xs text-navy-500 dark:text-white/45">{item.note}</p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy-900/[0.06] dark:bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.06, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
                      />
                    </div>
                  </div>
                  <span className="stat-mono shrink-0 text-xs font-semibold text-navy-400 dark:text-white/40">{pct}%</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
