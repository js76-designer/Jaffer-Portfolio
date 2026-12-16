import { motion } from 'framer-motion'
import { BrainCircuit, Code2, GraduationCap, Layers, MapPin } from 'lucide-react'
import { education, personalInfo } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const focusAreas = [
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    accent: 'text-purple-400 bg-purple-500/15 border-purple-500/25',
    description:
      'Building end-to-end machine learning workflows, supervised models (Regression & Classification), computer vision validation pipelines, and Retrieval-Augmented Generation (RAG) chatbots powered by Gemini API.',
  },
  {
    icon: Layers,
    title: 'Full Stack Engineering',
    accent: 'text-blue-400 bg-blue-500/15 border-blue-500/25',
    description:
      'Developing scalable web applications across React frontends and Spring Boot, Django, and Node.js/Express backends—backed by MySQL, REST APIs, WebSockets, and strong debugging fundamentals.',
  },
  {
    icon: Code2,
    title: 'System & Automation Mindset',
    accent: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/25',
    description:
      'Applying core computer science concepts—Virtual DOM, Diffing Algorithm, Load Balancing, Auto-scaling, and MCP—alongside workflow automation to solve practical enterprise challenges.',
  },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="About Me"
        title="Engineering AI-Driven & Full Stack Systems"
        subtitle="Combining strong academic foundations in Artificial Intelligence & Machine Learning with hands-on software engineering across real-world internships and national hackathons."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Education & Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs tracking-wider text-indigo-300 uppercase">
                  Education
                </p>
                <h3 className="text-lg font-bold text-white">
                  {education.institution}
                </h3>
              </div>
            </div>

            <p className="text-base font-semibold text-slate-100">
              {education.degree}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-slate-200">
                {education.duration}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                {education.location}
              </span>
              <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono font-semibold text-emerald-300">
                CGPA: {education.cgpa}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300/90">
              {personalInfo.summary}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
            <div>
              <p className="font-mono text-xl font-bold text-white">8.03</p>
              <p className="text-xs text-slate-400">CGPA</p>
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-white">3</p>
              <p className="text-xs text-slate-400">Internships</p>
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-white">1st</p>
              <p className="text-xs text-slate-400">Hackathon Win</p>
            </div>
          </div>
        </motion.div>

        {/* Technical Focus Pillars */}
        <div className="grid gap-4 lg:col-span-7">
          {focusAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${area.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white sm:text-lg">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300/85">
                      {area.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
