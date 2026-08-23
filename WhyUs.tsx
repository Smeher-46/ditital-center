import { motion } from 'framer-motion'
import { Timer, BadgeCheck, HandCoins, LockKeyhole, Laptop2, Smile } from 'lucide-react'
import SectionHeading from '../SectionHeading'

const REASONS = [
  { icon: Timer, title: 'Fast Turnaround', body: 'Most standard jobs are ready same-day, with express options for urgent deadlines.' },
  { icon: BadgeCheck, title: 'Professional Quality', body: 'Trained staff and well-maintained equipment mean consistent, clean output every time.' },
  { icon: HandCoins, title: 'Transparent, Affordable Pricing', body: 'Published price lists and package pricing — no surprises at the counter.' },
  { icon: LockKeyhole, title: 'Secure & Confidential', body: 'Personal documents, theses, and business files are handled with strict confidentiality.' },
  { icon: Laptop2, title: 'Digital-First Convenience', body: 'Online order intake and status updates bring a modern experience to a traditional service.' },
  { icon: Smile, title: 'Customer-Centered Service', body: 'Friendly guidance for first-time applicants, students, and non-technical customers alike.' },
]

export default function WhyUs() {
  return (
    <section className="section">
      <div className="container container-px">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="What sets Dire Print & Digital Center apart"
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-navy-900/[0.06] bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 dark:border-white/[0.08] dark:bg-white/[0.03]"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-500/[0.06] transition-transform duration-500 group-hover:scale-150" />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white dark:bg-accent-500">
                <r.icon className="h-5 w-5" />
              </span>
              <h3 className="relative mt-5 text-[15px] font-semibold text-navy-900 dark:text-white">{r.title}</h3>
              <p className="relative mt-2 text-[13.5px] leading-relaxed text-navy-600 dark:text-white/55">{r.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
