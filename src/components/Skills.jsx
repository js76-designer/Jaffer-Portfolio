import { motion } from 'framer-motion'
import {
  Boxes,
  Code2,
  Cpu,
  Database,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { useState } from 'react'
import { skillCategories } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const iconMap = {
  programming: Code2,
  frameworks: Boxes,
  libraries: Cpu,
  database: Database,
  concepts: Sparkles,
  devtools: Wrench,
}

const filterTabs = [
  { id: 'all', label: 'All Skills' },
  { id: 'fullstack', label: 'Full Stack & DB', categories: ['programming', 'frameworks', 'database'] },
  { id: 'aiml', label: 'AI / ML & Libraries', categories: ['libraries', 'frameworks'] },
  { id: 'core', label: 'Concepts & Tools', categories: ['concepts', 'devtools'] },
]

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all')

  const currentTab = filterTabs.find((tab) => tab.id === activeTab)
  const visibleCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => currentTab.categories.includes(cat.id))

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          kicker="Technical Arsenal"
          title="Skills & Technologies"
          subtitle="A focused toolkit spanning AI/ML modeling, full-stack frameworks, relational databases, and modern engineering concepts."
        />

        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="mb-12 flex flex-wrap gap-2"
        >
          {filterTabs.map((tab) => {
            const isSelected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isSelected
                    ? 'border border-indigo-400/50 bg-indigo-500/20 text-white shadow-[0_0_20px_-6px_rgba(99,102,241,0.65)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((category, index) => {
          const Icon = iconMap[category.id] || Code2
          return (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-6"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${category.accent} opacity-75 transition-opacity group-hover:opacity-100`}
              />

              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-indigo-300 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="font-mono text-[11px] text-slate-400">
                    {category.items.length} {category.items.length === 1 ? 'skill' : 'skills'}
                  </p>
                </div>
              </div>

              <p className="mb-4 text-xs leading-relaxed text-slate-400">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/45 hover:bg-indigo-500/15 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
