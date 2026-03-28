'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, MapPin, ExternalLink } from 'lucide-react'
import Image from 'next/image'

const roles = [
  'Software Development Engineer',
  'Backend Systems Architect',
  'Distributed Systems Enthusiast',
  'Competitive Programmer',
  'Open Source Contributor',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const role = roles[roleIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2200)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setRoleIndex((i) => (i + 1) % roles.length)
          }
        }
      },
      isDeleting ? 40 : 80
    )
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-indigo-600/10 dark:bg-indigo-600/15 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-violet-600/10 dark:bg-violet-600/15 rounded-full blur-[120px]"
          style={{ animation: 'pulse 5s cubic-bezier(0.4,0,0.6,1) infinite 1.5s' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/5 dark:bg-cyan-500/8 rounded-full blur-[100px]" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-100" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left — 3 cols */}
          <div className="lg:col-span-3">
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open to opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-zinc-900 dark:text-white leading-tight mb-4"
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text">Prashant</span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="h-10 mb-4"
            >
              <p className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-400 font-medium">
                {displayText}
                <span className="cursor text-indigo-500 ml-0.5">|</span>
              </p>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-500 text-sm mb-6"
            >
              <MapPin size={14} />
              <span>Bangalore, Karnataka, India</span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-lg"
            >
              Building scalable distributed systems at{' '}
              <span className="text-zinc-900 dark:text-zinc-200 font-semibold">DP World</span>.
              Previously at{' '}
              <span className="text-zinc-900 dark:text-zinc-200 font-semibold">Juspay</span>{' '}
              where I helped scale{' '}
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Namma Yatri</span>{' '}
              from <strong>3K → 200K</strong> daily rides. Passionate about backend
              engineering, OSM, and competitive programming.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-3 mb-8 max-w-sm"
            >
              {[
                { value: '3+', label: 'Years Exp' },
                { value: '200K', label: 'Daily Rides' },
                { value: '41+', label: 'Repos' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-3 rounded-xl bg-white/60 dark:bg-white/[0.03] border border-zinc-200/60 dark:border-white/[0.07] backdrop-blur-sm"
                >
                  <div className="text-xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow text-sm"
              >
                View Projects
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 rounded-xl border border-zinc-300 dark:border-white/10 text-zinc-700 dark:text-zinc-300 font-semibold hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all text-sm"
              >
                Contact Me
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-3"
            >
              {[
                { icon: Github, href: 'https://github.com/prashant601', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/prashant601', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:prashantsingh061201@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 border border-zinc-200/60 dark:border-white/[0.07] transition-all"
                  aria-label={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right — 2 cols */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            className="lg:col-span-2 hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 blur-2xl opacity-25 scale-110" />

              {/* Spinning ring */}
              <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-spin" style={{ animationDuration: '20s' }} />

              {/* Avatar */}
              <div className="relative w-64 h-64 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
                <Image
                  src="/avatar.jpg"
                  alt="Prashant Singh"
                  fill
                  className="object-cover object-[center_15%] scale-110"
                  priority
                />
              </div>

              {/* Floating badge — top right: DP World */}
              <motion.div
                animate={{ y: [-6, 4, -6] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -right-6 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 shadow-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 whitespace-nowrap"
              >
                🚢 DP World
              </motion.div>

              {/* Floating badge — bottom left: Juspay */}
              <motion.div
                animate={{ y: [4, -6, 4] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                className="absolute -bottom-3 -left-8 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 shadow-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 whitespace-nowrap"
              >
                ⚡ Juspay
              </motion.div>

              {/* Floating badge — mid right: Backend Engineer */}
              <motion.div
                animate={{ x: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/2 -right-6 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 shadow-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 whitespace-nowrap"
              >
                🛠️ SDE
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#experience"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-400 dark:text-zinc-600 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  )
}
