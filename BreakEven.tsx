import { motion } from 'framer-motion'
import { Crosshair, Calendar, Repeat, Users2 } from 'lucide-react'
import SectionHeading from '../SectionHeading'
import EstimateTag from '../EstimateTag'
import { formatETB } from '@/lib/utils'

const STRATEGIES = [
  {
    icon: Repeat,
    title: 'Keep fixed costs lean',
    body: 'Start with a compact team and right-sized equipment so the monthly cost floor stays close to ETB 38,000.',
  },
  {
    icon: Users2,
    title: 'Anchor on repeat segments',
    body: 'Students and offices generate predictable, recurring volume — reducing reliance on one-off walk-ins.',
  },
  {
    icon: Calendar,
    title: 'Ride seasonal peaks',
    body: 'Align marketing and staffing with thesis season, exam periods, and back-to-office months.',
  },
]

export default function BreakEven() {
  const monthlySurplus = 22000
  const startup = 250000
  const monthsToRecover = Math.ceil(startup / monthlySurplus)

  return (
    <section className="section">
      <div className="container container-px">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Break-Even Strategy"
            title="Path to covering costs and recovering startup capital"
            description="Based on illustrative monthly sales of ETB 60,000 against ETB 38,000 in expenses."
          />
          <EstimateTag />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-2xl bg-navy-950 p-8 text-white shadow-card"
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.15]" />
            <div className="relative flex items-center gap-2 text-accent-300">
              <Crosshair className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em]">Break-Even Point</span>
            </div>
            <p className="relative stat-mono mt-5 text-4xl font-bold">ETB {formatETB(38000)}</p>
            <p className="relative mt-1 text-sm text-white/50">in monthly sales covers operating expenses</p>

            <div className="relative mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-300">Capital Recovery (Illustrative)</p>
              <p className="stat-mono mt-3 text-3xl font-bold">~{monthsToRecover} months</p>
              <p className="mt-1 text-sm text-white/50">
                to recover the ETB {formatETB(startup)} startup investment at a steady ETB {formatETB(monthlySurplus)}/month surplus
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {STRATEGIES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-300">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-navy-900 dark:text-white">{s.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600 dark:text-white/55">{s.body}</p>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="card flex flex-col justify-center bg-accent-500/[0.06] p-6"
            >
              <p className="text-[13px] font-semibold text-accent-700 dark:text-accent-300">Planning note</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600 dark:text-white/60">
                All figures are illustrative planning estimates for a first-year operation and should be
                revisited quarterly against actual sales and cost data.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
