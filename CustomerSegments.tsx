import { motion } from 'framer-motion'
import { GraduationCap, Building2, Briefcase, Landmark } from 'lucide-react'
import SectionHeading from '../SectionHeading'

const SEGMENTS = [
  {
    icon: GraduationCap,
    title: 'Students & Researchers',
    body: 'University and college students needing thesis printing, binding, formatting, and scanning ahead of deadlines.',
    share: '35%',
  },
  {
    icon: Briefcase,
    title: 'Job Seekers & Professionals',
    body: 'Individuals needing CV writing, cover letters, and document formatting for local and international applications.',
    share: '25%',
  },
  {
    icon: Building2,
    title: 'Small Businesses & Traders',
    body: 'Shops and traders needing business cards, flyers, signage design, and everyday photocopying.',
    share: '25%',
  },
  {
    icon: Landmark,
    title: 'Offices & Government Clients',
    body: 'NGOs, schools, and local offices needing bulk printing, binding, and document services.',
    share: '15%',
  },
]

export default function CustomerSegments() {
  return (
    <section className="section">
      <div className="container container-px">
        <SectionHeading
          eyebrow="Customer Segments"
          title="Built around Dire Dawa's four core customer groups"
          description="Illustrative share of expected foot traffic and orders, used to guide staffing, stock, and marketing priorities."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENTS.map((seg, i) => (
            <motion.div
              key={seg.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="card relative overflow-hidden p-7"
            >
              <span className="stat-mono absolute -right-2 -top-3 text-6xl font-bold text-navy-900/[0.04] dark:text-white/[0.05]">
                {seg.share}
              </span>
              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white dark:bg-accent-500">
                <seg.icon className="h-5 w-5" />
              </span>
              <h3 className="relative mt-5 text-[15px] font-semibold text-navy-900 dark:text-white">{seg.title}</h3>
              <p className="relative mt-2 text-[13.5px] leading-relaxed text-navy-600 dark:text-white/55">{seg.body}</p>
              <p className="relative mt-4 stat-mono text-sm font-semibold text-accent-600 dark:text-accent-300">
                ~{seg.share} of orders
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
