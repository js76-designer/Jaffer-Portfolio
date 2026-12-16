import { motion } from 'framer-motion'
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import SectionHeading from './SectionHeading'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).'
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (submitted) setSubmitted(false)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2400)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const subject = encodeURIComponent(form.subject.trim())
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    const mailtoHref = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`

    setSubmitted(true)
    setErrors({})
    window.location.href = mailtoHref
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        kicker="Get In Touch"
        title="Let's Build Together"
        subtitle="Open to AI/ML engineering roles, full-stack opportunities, and collaborative technical projects."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 lg:col-span-5"
        >
          <div className="glass-card glass-card-hover rounded-2xl p-6">
            <h3 className="text-base font-bold text-white">Direct Contact</h3>
            <p className="mt-1 text-xs text-slate-400">
              Reach out directly via email, phone, or professional profiles.
            </p>

            <div className="mt-5 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex min-w-0 items-center gap-3 text-left group"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-400">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-slate-100 group-hover:text-indigo-300 transition-colors">
                      {personalInfo.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={personalInfo.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.05]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-400/25">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-slate-400">Phone</p>
                  <p className="text-sm font-medium text-slate-100">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300 border border-purple-400/25">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-slate-100">
                    {personalInfo.location}, {personalInfo.postalCode}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-blue-400/45 hover:bg-blue-500/10 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-indigo-400/45 hover:bg-indigo-500/10 hover:text-white"
              >
                <GithubIcon className="h-4 w-4 text-indigo-300" />
                <span>{personalInfo.githubUsername}</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`w-full rounded-xl border bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-rose-500/60 focus:ring-rose-500/30'
                      : 'border-white/10 focus:border-indigo-400/60 focus:ring-indigo-500/25'
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1 text-xs text-rose-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  className={`w-full rounded-xl border bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-rose-500/60 focus:ring-rose-500/30'
                      : 'border-white/10 focus:border-indigo-400/60 focus:ring-indigo-500/25'
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1 text-xs text-rose-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Internship / Role / Project Collaboration"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? 'contact-subject-error' : undefined
                }
                className={`w-full rounded-xl border bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                  errors.subject
                    ? 'border-rose-500/60 focus:ring-rose-500/30'
                    : 'border-white/10 focus:border-indigo-400/60 focus:ring-indigo-500/25'
                }`}
              />
              {errors.subject && (
                <p
                  id="contact-subject-error"
                  className="mt-1 text-xs text-rose-400"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                className={`w-full resize-none rounded-xl border bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                  errors.message
                    ? 'border-rose-500/60 focus:ring-rose-500/30'
                    : 'border-white/10 focus:border-indigo-400/60 focus:ring-indigo-500/25'
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1 text-xs text-rose-400"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {submitted && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Your default email app has been opened with a pre-filled draft
                  to <strong>{personalInfo.email}</strong>. If it did not open,
                  you can copy my email address on the left.
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-slate-400">
                Opens your email client directly with{' '}
                <span className="font-mono text-slate-300">mailto:</span>
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(99,102,241,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_36px_-4px_rgba(99,102,241,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
