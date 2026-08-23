import { motion } from 'framer-motion'
import SectionHeading from '../SectionHeading'

const PHASES = [
  {
    range: 'Months 1–3',
    title: 'Launch & Local Foundation',
    items: ['Fit out shop, install equipment', 'Hire and train core staff', 'Launch signage, social pages & price list', 'Build relationships with nearby schools & offices'],
  },
  {
    range: 'Months 4–6',
    title: 'Stabilize & Systemize',
    items: ['Introduce online order intake', 'Track cost-per-job to refine pricing', 'Launch student & bulk discount packages', 'Reach consistent break-even sales'],
  },
  {
    range: 'Months 7–9',
    title: 'Expand Services',
    items: ['Grow graphic design & branding client base', 'Add basic IT support & website packages', 'Formalize B2B contracts with offices/NGOs', 'Introduce loyalty pricing for repeat clients'],
  },
  {
    range: 'Months 10–12',
    title: 'Scale & Reinvest',
    items: ['Evaluate second equipment upgrade', 'Reinvest surplus into marketing & capacity', 'Assess demand for a second location', 'Publish year-one performance review'],
  },
]

export default function Roadmap() {
  return (
    <section id="roadmap" className="section bg-navy-50/40 dark:bg-white/[0.02]">
      <div className="container container-px">
        <SectionHeading
          eyebrow="12-Month Growth Roadmap"
          title="A phased path from launch to a scalable operation"
          description="Ordered by dependency — each phase builds the operational foundation the next phase relies on."
          align="center"
        />

        <div className="relative mt-16">
          <div className="absolute left-[19px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-accent-500/40 via-accent-500/20 to-transparent sm:block" />
          <div className="space-y-10">
            {PHASES.map((phase, i) => (
              <motion.div
                key={phase.range}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col gap-5 sm:flex-row sm:items-start"
              >
                <div className="flex items-center gap-4 sm:w-56 sm:shrink-0">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 stat-mono text-xs font-bold text-white dark:bg-accent-500">
                    {i + 1}
                  </span>
                  <div>
                    <p className="stat-mono text-xs font-semibold uppercase tracking-wide text-accent-600 dark:text-accent-300">{phase.range}</p>
                    <p className="text-sm font-semibold text-navy-900 dark:text-white">{phase.title}</p>
                  </div>
                </div>
                <div className="card flex-1 p-6">
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-navy-600 dark:text-white/65">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
