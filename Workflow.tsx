import { motion } from 'framer-motion'
import { MessageSquareText, FileSearch, PenTool, PackageCheck, Handshake } from 'lucide-react'
import SectionHeading from '../SectionHeading'

const STEPS = [
  { icon: MessageSquareText, title: 'Request', body: 'Customer submits a job in-store, by phone, or through our online intake form.' },
  { icon: FileSearch, title: 'Review & Quote', body: 'We confirm specs, materials, and turnaround, and share a clear price upfront.' },
  { icon: PenTool, title: 'Production', body: 'Printing, design, binding, or formatting work is completed by trained staff.' },
  { icon: PackageCheck, title: 'Quality Check', body: 'Every job is checked for accuracy, print quality, and finishing before handoff.' },
  { icon: Handshake, title: 'Delivery', body: 'Customer picks up or receives the finished job — on time, as quoted.' },
]

export default function Workflow() {
  return (
    <section className="section bg-navy-50/40 dark:bg-white/[0.02]">
      <div className="container container-px">
        <SectionHeading
          eyebrow="Workflow"
          title="From request to delivery, in five clear steps"
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="card flex h-full flex-col items-start p-6">
                <span className="stat-mono text-xs font-semibold text-accent-500/70">Step {i + 1}</span>
                <span className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-300">
                  <step.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[14.5px] font-semibold text-navy-900 dark:text-white">{step.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-navy-600 dark:text-white/55">{step.body}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-accent-500/30 lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
