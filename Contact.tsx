import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'
import SectionHeading from '../SectionHeading'

const CONTACT_DETAILS = [
  { icon: MapPin, label: 'Location', value: 'Sabian Road area, Dire Dawa, Ethiopia' },
  { icon: Phone, label: 'Phone', value: '+251 9XX XXX XXX' },
  { icon: Mail, label: 'Email', value: 'hello@direprintdigital.et' },
  { icon: Clock, label: 'Hours', value: 'Mon–Sat, 8:00 AM – 8:00 PM' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section">
      <div className="container container-px">
        <SectionHeading
          eyebrow="Contact"
          title="Tell us what you need — we'll quote it fast"
          description="Reach out for a quote, a bulk order, or to ask about turnaround time. We typically respond within a few hours."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="space-y-4"
          >
            {CONTACT_DETAILS.map((c) => (
              <div key={c.label} className="card flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white dark:bg-accent-500">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-white/45">{c.label}</p>
                  <p className="mt-1 text-[14.5px] font-medium text-navy-900 dark:text-white">{c.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="card p-7 sm:p-9"
          >
            {submitted ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                <h3 className="mt-4 text-lg font-semibold text-navy-900 dark:text-white">Request received</h3>
                <p className="mt-2 max-w-xs text-sm text-navy-600 dark:text-white/55">
                  Thanks for reaching out — our team will get back to you shortly with a quote.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-accent-600 hover:text-accent-500 dark:text-accent-300"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-white/45">Full name</label>
                  <input id="name" required type="text" placeholder="Your name" className="mt-2 w-full rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-accent-500 dark:border-white/10 dark:bg-white/5 dark:text-white" />
                </div>
                <div>
                  <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-white/45">Phone or email</label>
                  <input id="phone" required type="text" placeholder="How can we reach you?" className="mt-2 w-full rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-accent-500 dark:border-white/10 dark:bg-white/5 dark:text-white" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="service" className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-white/45">Service needed</label>
                  <select id="service" className="mt-2 w-full rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-accent-500 dark:border-white/10 dark:bg-white/5 dark:text-white">
                    <option>Printing & Photocopying</option>
                    <option>Binding & Lamination</option>
                    <option>CV & Document Formatting</option>
                    <option>Thesis & Project Printing</option>
                    <option>Graphic Design</option>
                    <option>Business Cards & Flyers</option>
                    <option>IT & Website Services</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-white/45">Details</label>
                  <textarea id="message" required rows={4} placeholder="Tell us about your job — page count, deadline, format..." className="mt-2 w-full resize-none rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-accent-500 dark:border-white/10 dark:bg-white/5 dark:text-white" />
                </div>
                <button type="submit" className="btn-primary sm:col-span-2">
                  Send Request
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
