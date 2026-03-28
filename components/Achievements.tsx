'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Star, Zap, Code2, Globe } from 'lucide-react'

type StatItem = {
  value: number
  suffix: string
  label: string
  sublabel: string
  color: string
  icon: React.ElementType
}

const stats: StatItem[] = [
  {
    value: 1912,
    suffix: '',
    label: 'CodeChef Rating',
    sublabel: '4★ — Top competitive programmer',
    color: 'from-amber-500 to-orange-500',
    icon: Star,
  },
  {
    value: 1584,
    suffix: '',
    label: 'Codeforces Rating',
    sublabel: 'Specialist — consistent performer',
    color: 'from-blue-500 to-indigo-600',
    icon: Code2,
  },
  {
    value: 2,
    suffix: 'nd',
    label: 'All India Rank',
    sublabel: 'Codeforces Round 874 (Div 4)',
    color: 'from-indigo-500 to-violet-600',
    icon: Trophy,
  },
  {
    value: 5,
    suffix: 'th',
    label: 'Global Rank',
    sublabel: 'Out of 10,000+ participants',
    color: 'from-violet-500 to-purple-600',
    icon: Globe,
  },
]

const achievements = [
  {
    icon: '🥇',
    title: 'Global Rank 5 — All India Rank 2',
    description: 'Codeforces Round 874 (Div 4) out of 10,000+ participants',
    platform: 'Codeforces',
    color: 'border-blue-200 dark:border-blue-500/20 bg-blue-50 dark:bg-blue-500/5',
    badge: 'bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300',
  },
  {
    icon: '⭐',
    title: '4 Star Codecher',
    description: 'Maximum rating of 1912 on CodeChef platform',
    platform: 'CodeChef',
    color: 'border-amber-200 dark:border-amber-500/20 bg-amber-50 dark:bg-amber-500/5',
    badge: 'bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300',
  },
  {
    icon: '🌍',
    title: 'Global Rank 114',
    description: 'December CodeChef Long Challenge out of 22,000+ participants',
    platform: 'CodeChef',
    color: 'border-orange-200 dark:border-orange-500/20 bg-orange-50 dark:bg-orange-500/5',
    badge: 'bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-300',
  },
  {
    icon: '💡',
    title: 'Specialist — Codeforces',
    description: 'Maximum rating of 1584, solving 700+ competitive programming problems',
    platform: 'Codeforces',
    color: 'border-indigo-200 dark:border-indigo-500/20 bg-indigo-50 dark:bg-indigo-500/5',
    badge: 'bg-indigo-100 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
  },
]

const codingProfiles = [
  { name: 'LeetCode', emoji: '🔥', href: 'https://leetcode.com/u/prashant_00/', color: 'hover:border-orange-400 dark:hover:border-orange-500/50 hover:text-orange-600 dark:hover:text-orange-400' },
  { name: 'CodeChef', emoji: '👨‍🍳', href: 'https://www.codechef.com/users/prashant_00', color: 'hover:border-amber-400 dark:hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400' },
  { name: 'Codeforces', emoji: '⚡', href: 'https://codeforces.com/profile/prashant601', color: 'hover:border-blue-400 dark:hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400' },
  { name: 'GeeksforGeeks', emoji: '🌿', href: 'https://www.geeksforgeeks.org/profile/prashant601', color: 'hover:border-green-400 dark:hover:border-green-500/50 hover:text-green-600 dark:hover:text-green-400' },
  { name: 'HackerRank', emoji: '🎯', href: 'https://www.hackerrank.com/profile/prashant_00', color: 'hover:border-emerald-400 dark:hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400' },
]

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = value
    const duration = 1800
    const step = end / (duration / 16)

    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-indigo-500 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Competitive Programming
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4">
            <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Top competitive programmer with global rankings across multiple platforms.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="gradient-border-card p-5 text-center group hover:shadow-lg dark:hover:shadow-indigo-500/5 transition-all"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-3`}>
                <stat.icon size={20} className="text-white" />
              </div>
              <div className={`text-3xl font-black bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-1`}>
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm mb-0.5">{stat.label}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-500">{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>

        {/* Achievement cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`p-5 rounded-2xl border ${ach.color} transition-all duration-200`}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl shrink-0">{ach.icon}</span>
                <div>
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1">{ach.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-2">{ach.description}</p>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${ach.badge}`}>
                    {ach.platform}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coding profiles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-500 uppercase tracking-widest mb-5">
            Coding Profiles
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {codingProfiles.map((profile) => (
              <motion.a
                key={profile.name}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] text-zinc-700 dark:text-zinc-300 font-medium text-sm transition-all ${profile.color}`}
              >
                <span>{profile.emoji}</span>
                {profile.name}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
