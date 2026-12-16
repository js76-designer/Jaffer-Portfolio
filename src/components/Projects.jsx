import { motion } from 'framer-motion'
import { ArrowUpRight, Bot, Car, CheckCircle2, LineChart } from 'lucide-react'
import { personalInfo, projects } from '../data/portfolioData'
import { GithubIcon } from './BrandIcons'
import SectionHeading from './SectionHeading'

const projectIcons = {
  skillbuilder: LineChart,
  'stadium-concierge': Bot,
  ride360: Car,
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        kicker="Featured Work"
        title="Selected Projects"
        subtitle="Full-stack and GenAI applications built with clean architectures, interactive user journeys, and high test reliability."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const Icon = projectIcons[project.id] || LineChart
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card glass-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
            >
              {/* Subtle Top Aura */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${project.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative">
                <div className="mb-5 flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-indigo-300 shadow-inner transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium text-slate-300">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-indigo-200 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-wide text-indigo-300">
                  {project.subtitle}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-6 border-t border-white/[0.08] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 transition-colors hover:text-white"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Explore on GitHub ({personalInfo.githubUsername})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
