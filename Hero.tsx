import { motion } from 'framer-motion'
import { ArrowUpRight, Download, ShieldCheck, Zap, Wallet, Sparkles } from 'lucide-react'

const TRUST_PILLS = [
  { icon: Zap, label: 'Fast turnaround' },
  { icon: ShieldCheck, label: 'Secure & confidential' },
  { icon: Wallet, label: 'Affordable pricing' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-950 pb-24 pt-36 sm:pb-32 sm:pt-44">
      {/* Ambient grid + glow */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.18]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent-500/20 blur-[140px]" />
      <div className="pointer-events-none absolute right-[-10%] top-1/3 h-72 w-72 rounded-full bg-accent-400/10 blur-[100px]" />

      <div className="container container-px relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-300 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Dire Dawa's Digital Print Hub
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl"
          >
            Every document, deadline, and design —
            <span className="bg-gradient-to-r from-accent-300 to-accent-500 bg-clip-text text-transparent"> handled with precision.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-[15.5px] leading-relaxed text-white/60"
          >
            Dire Print & Digital Center brings printing, photocopying, design, and IT services
            into one modern, technology-enabled counter — built for students, businesses,
            job-seekers, and government offices across Dire Dawa.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-primary">
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="/business-plan.pdf" download className="btn-secondary !border-white/15 !bg-white/[0.06] !text-white hover:!border-accent-400/50">
              <Download className="h-4 w-4" />
              Download Business Plan
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-11 flex flex-wrap gap-x-8 gap-y-4"
          >
            {TRUST_PILLS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-sm text-white/55">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] text-accent-300">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Signature visual: an animated "print bed" scanning card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-navy-900/60 p-6 shadow-2xl backdrop-blur-xl">
            <div className="absolute inset-0 bg-grid opacity-[0.25]" />
            {/* scan line */}
            <div className="pointer-events-none absolute inset-x-6 top-6 h-0.5 animate-scan bg-gradient-to-r from-transparent via-accent-400 to-transparent shadow-[0_0_20px_4px_rgba(37,99,235,0.6)]" />

            <div className="relative space-y-3">
              {[
                { label: 'Thesis_Final_Draft.pdf', status: 'Printing — Page 42/120', pct: 78 },
                { label: 'CV_Amanuel_2026.docx', status: 'Formatting complete', pct: 100 },
                { label: 'Wedding_Invite_Flyer.ai', status: 'Design review', pct: 54 },
                { label: 'Business_Cards_Selam.pdf', status: 'Lamination queue', pct: 30 },
              ].map((doc, i) => (
                <motion.div
                  key={doc.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
                >
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-medium text-white/85">{doc.label}</span>
                    <span className="stat-mono text-accent-300">{doc.pct}%</span>
                  </div>
                  <p className="mt-1 text-[11px] text-white/45">{doc.status}</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${doc.pct}%` }}
                      transition={{ duration: 1, delay: 0.7 + i * 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-500"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* floating stat chips */}
          <motion.div
            className="glass absolute -left-8 -top-6 hidden rounded-2xl px-4 py-3 shadow-card sm:block"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="stat-mono text-lg font-semibold text-navy-900 dark:text-white">98%</p>
            <p className="text-[11px] text-navy-500 dark:text-white/50">On-time delivery</p>
          </motion.div>
          <motion.div
            className="glass absolute -bottom-6 -right-6 hidden rounded-2xl px-4 py-3 shadow-card sm:block"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <p className="stat-mono text-lg font-semibold text-navy-900 dark:text-white">12+</p>
            <p className="text-[11px] text-navy-500 dark:text-white/50">Services under one roof</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
