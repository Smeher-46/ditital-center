import { motion } from 'framer-motion'
import { AlertTriangle, ShieldCheck } from 'lucide-react'
import SectionHeading from '../SectionHeading'

const RISKS = [
  {
    risk: 'Equipment breakdown or downtime',
    mitigation: 'Preventive maintenance schedule and a backup relationship with a local repair technician.',
  },
  {
    risk: 'Power interruptions',
    mitigation: 'Backup power (generator/inverter) to keep production running during outages.',
  },
  {
    risk: 'Seasonal demand swings',
    mitigation: 'Diversified service mix (design, IT, business clients) to smooth out student-season dips.',
  },
  {
    risk: 'Price competition from informal shops',
    mitigation: 'Compete on reliability, quality, and turnaround — not on being the cheapest option.',
  },
  {
    risk: 'Cash flow gaps',
    mitigation: 'Contingency reserve in the startup budget and disciplined expense tracking from month one.',
  },
  {
    risk: 'Data confidentiality concerns',
    mitigation: 'Clear document-handling policy and secure storage/disposal for sensitive customer files.',
  },
]

export default function RiskManagement() {
  return (
    <section id="risk" className="section">
      <div className="container container-px">
        <SectionHeading
          eyebrow="Risk Management"
          title="Known risks, and how we plan to manage them"
          description="Practical mitigations built into daily operations rather than treated as afterthoughts."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {RISKS.map((r, i) => (
            <motion.div
              key={r.risk}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="card overflow-hidden"
            >
              <div className="flex items-start gap-3 border-b border-navy-900/[0.06] p-5 dark:border-white/[0.08]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <p className="text-[13.5px] font-semibold text-navy-900 dark:text-white">{r.risk}</p>
              </div>
              <div className="flex items-start gap-3 p-5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <p className="text-[13.5px] leading-relaxed text-navy-600 dark:text-white/60">{r.mitigation}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
