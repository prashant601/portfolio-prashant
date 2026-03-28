'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/60 dark:border-white/[0.06] bg-white dark:bg-[#09090b]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <span className="text-white font-bold">PS</span>
            </div>
            <span className="font-bold text-lg text-zinc-900 dark:text-white">
              Prashant Singh
            </span>
          </motion.a>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-500 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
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
                className="p-2.5 rounded-xl border border-zinc-200/60 dark:border-white/[0.07] text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-all"
                aria-label={label}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-white/[0.06] to-transparent" />

          {/* Copyright */}
          <p className="text-xs text-zinc-400 dark:text-zinc-600 text-center flex items-center gap-1.5 flex-wrap justify-center">
            <span>© {new Date().getFullYear()} Prashant Singh. Built with</span>
            <Heart size={12} className="text-red-400 fill-red-400" />
            <span>using Next.js, Tailwind CSS &amp; Framer Motion.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
