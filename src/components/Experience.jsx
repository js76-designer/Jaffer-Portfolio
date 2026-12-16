import { motion } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react'
import { experiences } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        kicker="Career Timeline"
        title="Internship Experience"
        subtitle="Progressive hands-on industry experience across enterprise automation, full-stack web engineering, and AI/ML development."
      />

      <div className="relative pl-6 sm:pl-10">
        {/* Animated Vertical Spine */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ originY: 0 }}
          className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-blue-500 via-indigo-500/60 to-purple-500/15 sm:left-[19px]"
        />

        <div className="space-y-8">
          {experiences.map((exp, index) => {
            const isCurrent = exp.status === 'Current'
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-400/50 bg-[#070812] shadow-[0_0_20px_rgba(99,102,241,0.75)] sm:-left-[33px]"
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isCurrent
                        ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]'
                        : 'bg-indigo-400'
                    }`}
                  />
                </div>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-white sm:text-xl">
                          {exp.company}
                        </h3>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300">
                        <Briefcase className="h-4 w-4" />
                        <span>{exp.role}</span>
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-medium text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-blue-400" />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {exp.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
