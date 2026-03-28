'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    company: 'DP World',
    role: 'Group Software Development Engineer 1',
    period: 'July 2025 – Present',
    location: 'Bangalore, Karnataka',
    type: 'Full-time',
    color: 'from-blue-500 to-cyan-500',
    dotColor: 'bg-blue-500',
    highlights: [
      'Contributed to the core Shipment Service, migrating v3 shipment and consolidation flows supporting 5K+ active shipments across multiple tenants.',
      'Designed and implemented entity transfer workflows including a chained transfer mechanism live with 10K+ successful transfers within a week.',
      'Engineered end-to-end Purchase Order–driven shipment flows by integrating DP World\'s platform with the Infor system, enabling automated shipment and booking creation.',
      'Built secure and scalable SFTP-based payload ingestion pipelines for handling Infor shipment data, ensuring reliable data exchange and fault tolerance.',
    ],
    stack: ['Java', 'Spring Boot', 'Redis', 'Kafka', 'PostgreSQL', 'SFTP', 'Microservices'],
  },
  {
    company: 'Juspay',
    role: 'Software Development Engineer 1',
    period: 'July 2023 – July 2025',
    location: 'Bangalore, Karnataka',
    type: 'Full-time',
    color: 'from-violet-500 to-indigo-500',
    dotColor: 'bg-violet-500',
    highlights: [
      'Contributed to open mobility app (Namma Yatri), driving exponential growth in daily rides from 3K/day to 200K/day by delivering key innovative features.',
      'Enhanced the driver-centric subscription model, helping boost adoption among 40K+ drivers and fostering a driver-first ecosystem.',
      'Designed and built Driver-to-customer referral program, driving a 30K+ increase in user acquisition within a week.',
      'Researched and developed solutions for Open Source Maps (OSM) using Python, contributing to significant cost savings and accuracy improvements.',
      'Engineered a ride reallocation feature that improved ride availability for 50K+ daily users.',
      'Architected and Integrated the Payouts Service from scratch, driving a 3x increase in app referrals through Payout referral program.',
      'Built integrations with 6+ third-party services for WhatsApp, Maps, SMS, IVR, RC Verification, and a scalable notification service for metro ticketing.',
    ],
    stack: ['Haskell', 'Node.js', 'Python', 'PostgreSQL', 'Kafka', 'Redis', 'OSM', 'Microservices'],
  },
  {
    company: 'Juspay',
    role: 'Software Development Engineer – Intern',
    period: 'Feb 2023 – July 2023',
    location: 'Bangalore, Karnataka',
    type: 'Internship',
    color: 'from-pink-500 to-rose-500',
    dotColor: 'bg-pink-500',
    highlights: [
      'Engineered a comprehensive driver feedback system to capture ratings and scores, resulting in a 25% increase in driver engagement.',
      'Implemented a Kafka consumer that efficiently stores ride analytics data, enabling interactive notifications via CleverTap — 30% increase in customer engagement.',
      'Collaborated with ONDC to implement Beckn protocols, reducing latency by 40% and improving overall efficiency.',
    ],
    stack: ['Haskell', 'Kafka', 'PostgreSQL', 'CleverTap', 'Beckn Protocol'],
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <p className="text-indigo-500 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Career
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            From intern to engineer — building systems that scale to millions.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-violet-500/30 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div className={`absolute left-4 top-6 w-5 h-5 rounded-full ${exp.dotColor} shadow-lg border-2 border-white dark:border-[#09090b] hidden sm:block`} />

                {/* Card */}
                <div className="gradient-border-card p-6 sm:p-7 hover:shadow-xl dark:hover:shadow-indigo-500/5 transition-all duration-300">
                  {/* Company + badge */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                          {exp.company}
                        </h3>
                        <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20">
                          {exp.type}
                        </span>
                      </div>
                      <p className={`font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                        {exp.role}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400 text-sm">
                        <Calendar size={13} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400 text-sm mt-1 justify-end">
                        <MapPin size={13} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-5">
                    {exp.highlights.map((point, j) => (
                      <li key={j} className="flex gap-2 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500/60 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-white/[0.07]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
