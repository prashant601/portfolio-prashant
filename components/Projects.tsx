'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink, Layers } from 'lucide-react'

const projects = [
  {
    title: 'Block-Kart',
    emoji: '🛒',
    description:
      'A blockchain-based eCommerce platform with Admin Panel and NFT-based warranty management. Led a 3-member team to build this end-to-end Web3 solution.',
    longDescription: [
      'Enabled product authenticity by minting unique NFTs per product, giving users a verified physical-digital twin.',
      'Developed and deployed Ethereum smart contracts for warranty tracking, product verification, and ownership transfers.',
      'Integrated ERC-721 token standard for NFT minting and transfers.',
    ],
    stack: ['React.js', 'Node.js', 'MongoDB', 'Solidity', 'Ethereum', 'Web3.js', 'ERC-721'],
    github: 'https://github.com/prashant601',
    demo: '#',
    gradient: 'from-indigo-500 via-violet-500 to-purple-600',
    featured: true,
  },
  {
    title: 'F.R.I.D.A.Y Voice Assistant',
    emoji: '🤖',
    description:
      'A desktop AI voice assistant inspired by Iron Man\'s FRIDAY, built with Python. Handles voice commands, web search, system controls, and conversational interactions.',
    longDescription: [
      'Implements speech recognition and text-to-speech for natural voice interaction.',
      'Handles tasks like web search, opening applications, system info, and more.',
      'Built with Python using SpeechRecognition, pyttsx3, and various APIs.',
    ],
    stack: ['Python', 'SpeechRecognition', 'pyttsx3', 'Wikipedia API', 'Web Scraping'],
    github: 'https://github.com/prashant601/F.R.I.D.A.Y-Voice-Assistant',
    demo: null,
    gradient: 'from-cyan-500 via-blue-500 to-indigo-600',
    featured: false,
  },
  {
    title: 'Glassmorphism Cards UI',
    emoji: '🎨',
    description:
      'A collection of stunning glassmorphism-style UI cards built with CSS and JavaScript. Showcases modern frosted glass design patterns with smooth animations.',
    longDescription: [
      'Implements CSS backdrop-filter for the frosted glass effect.',
      'Responsive design with smooth hover animations and transitions.',
      'Open-source UI kit for developers to use in their projects.',
    ],
    stack: ['JavaScript', 'CSS', 'HTML', 'Glassmorphism', 'UI/UX'],
    github: 'https://github.com/prashant601/Glassmorphism-cards',
    demo: null,
    gradient: 'from-pink-500 via-rose-500 to-orange-500',
    featured: false,
  },
  {
    title: 'GlobetrotterGame',
    emoji: '🌍',
    description:
      'An interactive destination guessing game where players identify famous locations from clues. Features a global leaderboard and social challenge system.',
    longDescription: [
      'Geography-based trivia game with location clues and image hints.',
      'Challenge friends with unique share links.',
      'Real-time score tracking and global leaderboard.',
    ],
    stack: ['JavaScript', 'React.js', 'Node.js', 'REST API'],
    github: 'https://github.com/prashant601/GlobetrotterGame',
    demo: null,
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    featured: false,
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <p className="text-indigo-500 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Portfolio
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            A selection of projects I&apos;ve built — from blockchain platforms to AI assistants.
          </p>
        </motion.div>

        {/* Featured project — large card */}
        {featured.map((project) => (
          <motion.div
            key={project.title}
            {...fadeUp}
            transition={{ duration: 0.7 }}
            className="mb-8 relative rounded-2xl overflow-hidden group"
          >
            {/* Gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-90`} />
            <div className="absolute inset-0 bg-black/30" />
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 grid-bg opacity-20" />

            <div className="relative z-10 p-8 sm:p-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{project.emoji}</span>
                <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-widest">
                  Featured
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-white mb-3">{project.title}</h3>
              <p className="text-white/80 text-base mb-5 max-w-2xl">{project.description}</p>

              <ul className="space-y-2 mb-6">
                {project.longDescription.map((pt, i) => (
                  <li key={i} className="flex gap-2 text-white/70 text-sm">
                    <span className="text-white/50 mt-1">→</span>
                    {pt}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-white/15 text-white text-xs font-medium border border-white/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-semibold text-sm border border-white/20 transition-all"
                >
                  <Github size={16} />
                  View Code
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Other projects — grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((project, i) => (
            <motion.div
              key={project.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="gradient-border-card p-6 group hover:shadow-lg dark:hover:shadow-indigo-500/5 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{project.emoji}</span>
                <div className="flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-all"
                  >
                    <Github size={15} />
                  </a>
                  {project.demo && project.demo !== '#' && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-all"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.05] text-zinc-600 dark:text-zinc-400 text-xs border border-zinc-200/60 dark:border-white/[0.07]"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="px-2 py-0.5 rounded-md text-zinc-500 dark:text-zinc-500 text-xs">
                    +{project.stack.length - 4}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
