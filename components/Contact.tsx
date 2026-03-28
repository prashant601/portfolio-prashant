'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github, MapPin, Send } from 'lucide-react'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'prashantsingh061201@gmail.com',
    href: 'mailto:prashantsingh061201@gmail.com',
    color: 'from-red-500 to-rose-500',
    bg: 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 8127036162',
    href: 'tel:+918127036162',
    color: 'from-green-500 to-emerald-500',
    bg: 'bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/20',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/prashant601',
    href: 'https://linkedin.com/in/prashant601',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/prashant601',
    href: 'https://github.com/prashant601',
    color: 'from-zinc-700 to-zinc-900',
    bg: 'bg-zinc-100 dark:bg-white/[0.05] border-zinc-300 dark:border-white/[0.1]',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-100/50 dark:bg-white/[0.015]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-indigo-500 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Say Hello
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            I&apos;m currently open to new opportunities. Whether you have a question, a project
            idea, or just want to say hi — my inbox is always open!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left — message card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="gradient-border-card p-8"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
                Open to work
              </span>
            </div>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-3">
              Let&apos;s build something great together
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
              I&apos;m a backend engineer with experience in distributed systems, Kafka pipelines,
              and high-scale APIs. If you&apos;re looking for someone who can help your team ship
              reliable, scalable software — let&apos;s talk.
            </p>

            <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-500 text-sm mb-6">
              <MapPin size={14} />
              <span>Bangalore, Karnataka, India</span>
            </div>

            <motion.a
              href="mailto:prashantsingh061201@gmail.com"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow"
            >
              <Send size={16} />
              Send Email
            </motion.a>
          </motion.div>

          {/* Right — contact links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.label !== 'Email' && link.label !== 'Phone' ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ x: 4 }}
                className={`flex items-center gap-4 p-4 rounded-xl border ${link.bg} transition-all group`}
              >
                <div className={`p-2.5 rounded-lg bg-gradient-to-br ${link.color} shrink-0`}>
                  <link.icon size={18} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-500 uppercase tracking-wide mb-0.5">
                    {link.label}
                  </p>
                  <p className="text-zinc-800 dark:text-zinc-200 font-medium text-sm truncate">
                    {link.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
