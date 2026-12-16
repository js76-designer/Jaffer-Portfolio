import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight,
  Award,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import profilePhoto from '../assets/profile.jpg'
import { education, personalInfo } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personalInfo.animatedTitles.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl items-center px-4 pt-28 pb-16 sm:px-6 lg:px-8 lg:pt-32 lg:pb-24"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
        >
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md lg:justify-start">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Project Intern @ L&amp;T Construction</span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-indigo-400" />
              {personalInfo.location}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
            Hi, I&apos;m{' '}
            <span className="gradient-text block sm:inline">
              {personalInfo.name}
            </span>
          </h1>

          <div className="mt-4 flex h-10 items-center justify-center lg:justify-start">
            <div className="flex items-center gap-2.5 font-mono text-base font-medium text-indigo-300 sm:text-xl">
              <Sparkles className="h-4 w-4 shrink-0 text-purple-400" />
              <div className="relative h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personalInfo.animatedTitles[titleIndex]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                    className="block whitespace-nowrap"
                  >
                    {personalInfo.animatedTitles[titleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg lg:mx-0">
            {personalInfo.summary}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeDownloadName}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(99,102,241,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_-4px_rgba(99,102,241,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>Contact Me</span>
              <ArrowDownRight className="h-4 w-4 text-indigo-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub profile (${personalInfo.githubUsername})`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-indigo-400/40 hover:bg-white/[0.07] hover:text-white"
            >
              <GithubIcon className="h-4 w-4 text-indigo-300" />
              <span>{personalInfo.githubUsername}</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-indigo-400/40 hover:bg-white/[0.07] hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label={`Email ${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-indigo-400/40 hover:bg-white/[0.07] hover:text-white"
            >
              <Mail className="h-4 w-4 text-purple-400" />
              <span>{personalInfo.email}</span>
            </a>

            <a
              href={personalInfo.phoneHref}
              aria-label={`Call ${personalInfo.phone}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-indigo-400/40 hover:bg-white/[0.07] hover:text-white"
            >
              <Phone className="h-4 w-4 text-cyan-400" />
              <span>{personalInfo.phone}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Profile Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
            {/* Ambient Glow Behind Card */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-500/35 via-indigo-500/25 to-purple-500/35 opacity-75 blur-2xl"
            />

            {/* Portrait Frame */}
            <div className="glass-card relative rounded-[1.75rem] p-3 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]">
              <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-white">
                <img
                  src={profilePhoto}
                  alt="Mohammed Jaffer Sadique M I"
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="eager"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-semibold text-white">
                    BE CSE (AI &amp; ML)
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {education.institution}
                  </p>
                </div>
                <span className="rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-200">
                  CGPA {education.cgpa}
                </span>
              </div>
            </div>

            {/* Floating Achievement Pill */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="glass-card absolute -bottom-4 -left-4 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 border border-amber-400/25">
                <Award className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-white">1st Place Winner</p>
                <p className="text-[11px] text-slate-400">Arttifai Hackathon &apos;25</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
