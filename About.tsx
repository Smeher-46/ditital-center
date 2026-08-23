import { motion } from 'framer-motion'
import { Award, Users, Sparkles } from 'lucide-react'
import SectionHeading from '../SectionHeading'

const STATS = [
  { icon: Sparkles, value: '12+', label: 'Services under one roof' },
  { icon: Users, value: '4', label: 'Core customer segments served' },
  { icon: Award, value: '2026', label: 'Founding year' },
]

export default function About() {
  return (
    <section id="about" className="section bg-navy-50/40 dark:bg-white/[0.02]">
      <div className="container container-px grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">About Us</span>
          <h2 className="mt-5 text-3xl font-semibold leading-[1.15] tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Built in Dire Dawa, for the people of Dire Dawa
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-navy-600 dark:text-white/60">
            Dire Print & Digital Center was designed around a simple observation: students,
            professionals, and small businesses in Dire Dawa deserve a printing and digital
            services provider that behaves like a modern business — clear pricing, fast turnaround,
            and staff who understand both the print counter and the digital tools behind it.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-navy-600 dark:text-white/60">
            We combine dependable equipment with a lightweight digital workflow so every job —
            from a single photocopy to a full thesis binding order — is tracked, quoted fairly,
            and delivered on time.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="card p-5 text-center">
                <s.icon className="mx-auto h-4 w-4 text-accent-500" />
                <p className="stat-mono mt-2 text-xl font-bold text-navy-900 dark:text-white">{s.value}</p>
                <p className="mt-1 text-[11px] leading-tight text-navy-500 dark:text-white/45">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[28px] bg-navy-950 p-10 shadow-card">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.18]" />
            <div className="relative space-y-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-300">Our Commitment</p>
              <blockquote className="text-xl font-medium leading-snug">
                "Every document that comes through our door is treated like it matters —
                because to the person holding it, it always does."
              </blockquote>
              <div className="flex items-center gap-3 border-t border-white/10 pt-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-500 text-sm font-bold">DD</span>
                <div>
                  <p className="text-sm font-semibold">Founding Team</p>
                  <p className="text-xs text-white/50">Dire Print & Digital Center</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
