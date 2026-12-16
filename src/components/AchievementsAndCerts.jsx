import { motion } from 'framer-motion'
import { Award, BadgeCheck, Cloud, Code2, Medal, Sparkles, Trophy } from 'lucide-react'
import { achievements, certifications } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const certIcons = {
  'ey-microsoft': Sparkles,
  'aws-cloud-quest': Cloud,
  'edunet-aicte': Code2,
}

export default function AchievementsAndCerts() {
  return (
    <section
      id="achievements"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        kicker="Recognition & Credentials"
        title="Achievements & Certifications"
        subtitle="National-level hackathon wins and industry-backed certifications across AI, cloud computing, and full-stack development."
      />

      {/* Achievements Row */}
      <div className="mb-12 grid gap-5 lg:grid-cols-12">
        {achievements.map((item, index) => {
          const isFeatured = item.featured
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`glass-card glass-card-hover relative overflow-hidden rounded-2xl p-6 sm:p-7 ${
                isFeatured
                  ? 'border-amber-400/30 lg:col-span-7'
                  : 'lg:col-span-5'
              }`}
            >
              {isFeatured && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-amber-500/15 blur-3xl"
                />
              )}

              <div className="relative flex items-start gap-4">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                    isFeatured
                      ? 'border-amber-400/40 bg-amber-500/15 text-amber-300 shadow-[0_0_24px_-6px_rgba(251,191,36,0.55)]'
                      : 'border-indigo-400/30 bg-indigo-500/15 text-indigo-300'
                  }`}
                >
                  {isFeatured ? (
                    <Trophy className="h-6 w-6" />
                  ) : (
                    <Medal className="h-6 w-6" />
                  )}
                </span>

                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      isFeatured
                        ? 'border-amber-400/35 bg-amber-500/10 text-amber-200'
                        : 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200'
                    }`}
                  >
                    <Award className="h-3 w-3" />
                    {item.badge}
                  </span>

                  <h3 className="mt-2.5 text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {item.scope}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Certifications Grid */}
      <div>
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-200">
          <BadgeCheck className="h-4 w-4 text-blue-400" />
          <span>Verified Certifications</span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {certifications.map((cert, index) => {
            const Icon = certIcons[cert.id] || BadgeCheck
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-200">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">{cert.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                  {cert.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
