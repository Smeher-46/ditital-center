import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import SectionHeading from '../SectionHeading'
import { cn } from '@/lib/utils'

const PACKAGES = [
  {
    name: 'Student Essentials',
    tagline: 'For coursework & thesis season',
    price: 'From ETB 50',
    unit: 'per document',
    features: ['B/W & color printing', 'Spiral or thermal binding', 'Same-day turnaround', 'Student discount pricing'],
    highlighted: false,
  },
  {
    name: 'Career Boost',
    tagline: 'CVs & applications, done right',
    price: 'From ETB 250',
    unit: 'per package',
    features: ['Professional CV formatting', 'Cover letter drafting', 'Print + digital copies', 'Application form assistance'],
    highlighted: true,
  },
  {
    name: 'Business Identity',
    tagline: 'For shops, traders & startups',
    price: 'From ETB 800',
    unit: 'per package',
    features: ['Logo & business card design', 'Flyer or poster design', 'Lamination & signage', 'Bulk printing discounts'],
    highlighted: false,
  },
  {
    name: 'Office & Bulk',
    tagline: 'For NGOs, schools & offices',
    price: 'Custom quote',
    unit: 'volume pricing',
    features: ['Scheduled bulk printing', 'Dedicated account handling', 'Monthly invoicing', 'Priority queue'],
    highlighted: false,
  },
]

export default function Packages() {
  return (
    <section id="packages" className="section bg-navy-50/40 dark:bg-white/[0.02]">
      <div className="container container-px">
        <SectionHeading
          eyebrow="Service Packages"
          title="Simple packages for every kind of customer"
          description="Indicative starting prices — final quotes depend on page count, materials, and turnaround time."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'relative flex flex-col rounded-2xl p-7',
                pkg.highlighted
                  ? 'border-2 border-accent-500 bg-navy-900 text-white shadow-glow'
                  : 'card',
              )}
            >
              {pkg.highlighted && (
                <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-accent-500 px-3 py-1 text-[11px] font-semibold text-white">
                  <Star className="h-3 w-3 fill-white" /> Most Popular
                </span>
              )}
              <h3 className={cn('text-lg font-semibold', pkg.highlighted ? 'text-white' : 'text-navy-900 dark:text-white')}>
                {pkg.name}
              </h3>
              <p className={cn('mt-1 text-[13px]', pkg.highlighted ? 'text-white/60' : 'text-navy-500 dark:text-white/50')}>
                {pkg.tagline}
              </p>

              <div className="mt-6">
                <span className={cn('stat-mono text-2xl font-bold', pkg.highlighted ? 'text-white' : 'text-navy-900 dark:text-white')}>
                  {pkg.price}
                </span>
                <span className={cn('ml-1.5 text-xs', pkg.highlighted ? 'text-white/50' : 'text-navy-500 dark:text-white/50')}>
                  {pkg.unit}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li key={f} className={cn('flex items-start gap-2.5 text-[13.5px]', pkg.highlighted ? 'text-white/75' : 'text-navy-600 dark:text-white/65')}>
                    <Check className={cn('mt-0.5 h-4 w-4 shrink-0', pkg.highlighted ? 'text-accent-300' : 'text-accent-500')} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  'mt-7 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5',
                  pkg.highlighted ? 'bg-accent-500 text-white hover:bg-accent-400' : 'bg-navy-900 text-white dark:bg-white dark:text-navy-900',
                )}
              >
                Choose Package
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
