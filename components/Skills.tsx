'use client'

import { motion } from 'framer-motion'

type SkillCategory = {
  emoji: string
  label: string
  skills: string[]
  accent: string
  featured?: boolean
}

const categories: SkillCategory[] = [
  {
    emoji: '💻',
    label: 'Languages',
    accent: 'indigo',
    skills: ['Java', 'JavaScript', 'Python', 'C++', 'Haskell', 'SQL', 'TypeScript'],
  },
  {
    emoji: '⚙️',
    label: 'Backend',
    accent: 'violet',
    skills: ['Spring Boot', 'Node.js', 'REST APIs', 'Microservices', 'Spring MVC'],
  },
  {
    emoji: '🗄️',
    label: 'Databases',
    accent: 'cyan',
    skills: ['PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    emoji: '📨',
    label: 'Messaging',
    accent: 'amber',
    skills: ['Kafka', 'Event-driven', 'SFTP Pipelines', 'Pub/Sub'],
  },
  {
    emoji: '☁️',
    label: 'Cloud & Infra',
    accent: 'orange',
    featured: true,
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
  },
  {
    emoji: '📊',
    label: 'Observability',
    accent: 'emerald',
    skills: ['Grafana', 'Kibana', 'Structured Logging'],
  },
  {
    emoji: '🏗️',
    label: 'System Design',
    accent: 'rose',
    skills: ['Distributed Systems', 'Caching', 'Rate Limiting', 'Idempotency'],
  },
  {
    emoji: '🔧',
    label: 'Tools',
    accent: 'blue',
    skills: ['Git', 'OSM', 'Postman', 'IntelliJ', 'Linux'],
  },
]

const accentMap: Record<string, { border: string; pill: string; glow: string }> = {
  indigo: {
    border: 'border-indigo-400/60 dark:border-indigo-500/50',
    pill: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/20',
    glow: 'shadow-indigo-500/10',
  },
  violet: {
    border: 'border-violet-400/60 dark:border-violet-500/50',
    pill: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/20',
    glow: 'shadow-violet-500/10',
  },
  cyan: {
    border: 'border-cyan-400/60 dark:border-cyan-500/50',
    pill: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/20',
    glow: 'shadow-cyan-500/10',
  },
  amber: {
    border: 'border-amber-400/60 dark:border-amber-500/50',
    pill: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/20',
    glow: 'shadow-amber-500/10',
  },
  orange: {
    border: 'border-orange-400/70 dark:border-orange-400/60',
    pill: 'bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/20',
    glow: 'shadow-orange-500/15',
  },
  emerald: {
    border: 'border-emerald-400/60 dark:border-emerald-500/50',
    pill: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/20',
    glow: 'shadow-emerald-500/10',
  },
  rose: {
    border: 'border-rose-400/60 dark:border-rose-500/50',
    pill: 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/20',
    glow: 'shadow-rose-500/10',
  },
  blue: {
    border: 'border-blue-400/60 dark:border-blue-500/50',
    pill: 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/20',
    glow: 'shadow-blue-500/10',
  },
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-100/50 dark:bg-white/[0.015]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-indigo-500 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4">
            Skills that fuel{' '}
            <span className="gradient-text">my work</span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Tools and technologies I use to build high-scale backend systems.
          </p>
        </motion.div>

        {/* Tile grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => {
            const ac = accentMap[cat.accent]
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`
                  relative group rounded-2xl p-5
                  bg-white dark:bg-zinc-900/60
                  border-2 transition-all duration-300 cursor-default
                  ${cat.featured
                    ? `${ac.border} shadow-lg ${ac.glow}`
                    : 'border-zinc-200/70 dark:border-white/[0.07] hover:border-transparent'
                  }
                  hover:shadow-xl hover:${ac.glow}
                `}
              >
                {/* Hover gradient border overlay */}
                {!cat.featured && (
                  <div className={`absolute inset-0 rounded-2xl border-2 ${ac.border} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
                )}

                {/* Category header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-white/[0.06] flex items-center justify-center text-lg shrink-0">
                    {cat.emoji}
                  </div>
                  <h3 className="font-bold text-zinc-800 dark:text-zinc-100 text-sm">
                    {cat.label}
                  </h3>
                </div>

                {/* Skill pills */}
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all duration-200 ${ac.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
