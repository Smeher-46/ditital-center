import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Wallet, PieChart } from 'lucide-react'
import SectionHeading from '../SectionHeading'
import EstimateTag from '../EstimateTag'
import { formatETB } from '@/lib/utils'

const REVENUE_STREAMS = [
  { label: 'Printing & Photocopying', value: 22000 },
  { label: 'Binding, Lamination & Scanning', value: 12000 },
  { label: 'Design & Branding Work', value: 11000 },
  { label: 'CV & Document Services', value: 8000 },
  { label: 'IT & Website Services', value: 7000 },
]

const EXPENSES = [
  { label: 'Rent & Utilities', value: 12000 },
  { label: 'Materials (paper, ink, toner)', value: 10000 },
  { label: 'Staff Wages', value: 9000 },
  { label: 'Marketing & Maintenance', value: 4000 },
  { label: 'Transport & Miscellaneous', value: 3000 },
]

const SALES = 60000
const COSTS = 38000
const SURPLUS = 22000

export default function Dashboard() {
  const maxRevenue = Math.max(...REVENUE_STREAMS.map((r) => r.value))
  const maxExpense = Math.max(...EXPENSES.map((e) => e.value))

  return (
    <section id="dashboard" className="section bg-navy-50/40 dark:bg-white/[0.02]">
      <div className="container container-px">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Revenue & Expense Dashboard"
            title="A realistic monthly picture, once operations stabilize"
            description="Illustrative monthly figures used for planning purposes — actuals will vary with season, location, and demand."
          />
          <EstimateTag />
        </div>

        {/* Top stat row */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            { icon: TrendingUp, label: 'Monthly Sales', value: SALES, tone: 'text-emerald-500' },
            { icon: TrendingDown, label: 'Monthly Expenses', value: COSTS, tone: 'text-rose-500' },
            { icon: Wallet, label: 'Operating Surplus', value: SURPLUS, tone: 'text-accent-500' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-navy-500 dark:text-white/50">{s.label}</span>
                <s.icon className={`h-4 w-4 ${s.tone}`} />
              </div>
              <p className="stat-mono mt-3 text-3xl font-bold text-navy-900 dark:text-white">
                ETB {formatETB(s.value)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bar charts */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="card p-7"
          >
            <div className="flex items-center gap-2">
              <PieChart className="h-4 w-4 text-accent-500" />
              <h3 className="text-sm font-semibold text-navy-900 dark:text-white">Revenue by Service Stream</h3>
            </div>
            <div className="mt-6 space-y-4">
              {REVENUE_STREAMS.map((r, i) => (
                <div key={r.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-navy-600 dark:text-white/60">{r.label}</span>
                    <span className="stat-mono font-semibold text-navy-900 dark:text-white">ETB {formatETB(r.value)}</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-navy-900/[0.06] dark:bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(r.value / maxRevenue) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="card p-7"
          >
            <div className="flex items-center gap-2">
              <PieChart className="h-4 w-4 text-rose-500" />
              <h3 className="text-sm font-semibold text-navy-900 dark:text-white">Monthly Expense Breakdown</h3>
            </div>
            <div className="mt-6 space-y-4">
              {EXPENSES.map((e, i) => (
                <div key={e.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-navy-600 dark:text-white/60">{e.label}</span>
                    <span className="stat-mono font-semibold text-navy-900 dark:text-white">ETB {formatETB(e.value)}</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-navy-900/[0.06] dark:bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(e.value / maxExpense) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-rose-400 to-rose-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
