import { motion } from 'framer-motion'
import { Target, Eye, Gauge } from 'lucide-react'
import SectionHeading from '../SectionHeading'

const PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    body: 'Give every student, professional, and business in Dire Dawa a reliable place to print, design, and digitize their work — without long queues or guesswork on price.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    body: 'To become Dire Dawa\'s most trusted digital services brand — the first name people think of for printing, design, and everyday IT needs.',
  },
  {
    icon: Gauge,
    title: 'How We Operate',
    body: 'A single, well-equipped storefront combining production hardware with a lightweight digital workflow — online order intake, transparent pricing, and fast handoff.',
  },
]

const POSITIONING = ['Fast', 'Professional', 'Affordable', 'Secure', 'Digital']

export default function Overview() {
  return (
    <section id="overview" className="section">
      <div className="container container-px">
        <SectionHeading
          eyebrow="Business Overview"
          title="A modern services counter, built like a technology business"
          description="Dire Print & Digital Center is positioned as a lean, professional operation from day one — combining classic print-shop reliability with a digital-first customer experience."
        />

        <div className="mt-10 flex flex-wrap gap-3">
          {POSITIONING.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="rounded-full border border-accent-500/20 bg-accent-500/[0.06] px-4 py-2 text-sm font-semibold text-accent-700 dark:text-accent-300"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="card p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white dark:bg-accent-500">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy-900 dark:text-white">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-600 dark:text-white/60">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
