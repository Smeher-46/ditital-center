import { motion } from 'framer-motion'
import {
  Printer, Copy, Palette, ScanLine, BookOpen, Layers,
  FileText, GraduationCap, IdCard, Megaphone, Globe, Wrench,
} from 'lucide-react'
import SectionHeading from '../SectionHeading'

const SERVICES = [
  { icon: Printer, title: 'Printing & Black/White Copies', body: 'High-speed document printing and photocopying for everyday needs.' },
  { icon: Palette, title: 'Color Printing', body: 'Vivid, accurate color output for reports, photos, and marketing materials.' },
  { icon: ScanLine, title: 'Scanning', body: 'Fast digitization of paper documents into clean, shareable PDFs.' },
  { icon: BookOpen, title: 'Binding', body: 'Spiral, comb, and thermal binding for reports, manuals, and portfolios.' },
  { icon: Layers, title: 'Lamination', body: 'Protective lamination for IDs, certificates, and menus.' },
  { icon: IdCard, title: 'CV Writing & Formatting', body: 'Professionally formatted CVs and cover letters that stand out.' },
  { icon: FileText, title: 'Document Formatting', body: 'Clean layout and formatting for reports, letters, and proposals.' },
  { icon: GraduationCap, title: 'Thesis & Project Printing', body: 'Bulk, deadline-ready printing and binding for academic submissions.' },
  { icon: Palette, title: 'Graphic Design', body: 'Logos, posters, and branded materials designed in-house.' },
  { icon: Megaphone, title: 'Business Cards & Flyers', body: 'Sharp, print-ready marketing collateral for local businesses.' },
  { icon: Globe, title: 'Online Applications', body: 'Assistance with visa, scholarship, and job application submissions.' },
  { icon: Wrench, title: 'Basic IT & Website Services', body: 'Device setup, troubleshooting, and simple business websites.' },
]

export default function Services() {
  return (
    <section id="services" className="section bg-navy-50/40 dark:bg-white/[0.02]">
      <div className="container container-px">
        <SectionHeading
          eyebrow="Services"
          title="One counter for printing, design, and digital needs"
          description="A single service menu that covers what students, offices, and small businesses in Dire Dawa need most — no need to visit three different shops."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-600 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-white dark:text-accent-300">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[15px] font-semibold text-navy-900 dark:text-white">{s.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy-600 dark:text-white/55">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
