'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Star, GitFork, ExternalLink, Code2, RefreshCw } from 'lucide-react'

type Repo = {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  topics: string[]
}

const langColorMap: Record<string, string> = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  Haskell: '#5e5086',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Go: '#00ADD8',
  Rust: '#dea584',
  Solidity: '#AA6746',
}

function getLangColor(lang: string | null): string {
  if (!lang) return '#8b949e'
  return langColorMap[lang] || '#8b949e'
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days < 1) return 'today'
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}

// Skeleton card
function SkeletonCard() {
  return (
    <div className="gradient-border-card p-5 animate-pulse">
      <div className="flex justify-between mb-3">
        <div className="w-6 h-6 rounded-md bg-zinc-200 dark:bg-white/[0.06]" />
        <div className="w-16 h-4 rounded bg-zinc-200 dark:bg-white/[0.06]" />
      </div>
      <div className="w-3/4 h-4 rounded bg-zinc-200 dark:bg-white/[0.06] mb-2" />
      <div className="w-full h-3 rounded bg-zinc-200 dark:bg-white/[0.04] mb-1" />
      <div className="w-2/3 h-3 rounded bg-zinc-200 dark:bg-white/[0.04] mb-4" />
      <div className="flex gap-3">
        <div className="w-16 h-3 rounded bg-zinc-200 dark:bg-white/[0.04]" />
        <div className="w-12 h-3 rounded bg-zinc-200 dark:bg-white/[0.04]" />
      </div>
    </div>
  )
}

export default function GitHubRepos() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [showAll, setShowAll] = useState(false)

  const fetchRepos = async () => {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch(
        'https://api.github.com/users/prashant601/repos?sort=updated&per_page=30',
        { headers: { Accept: 'application/vnd.github.v3+json' } }
      )
      if (!res.ok) throw new Error('Failed')
      const data: Repo[] = await res.json()
      // Sort: starred repos first, then by updated
      const sorted = data
        .filter((r) => !r.name.includes('prashant601') || r.stargazers_count > 0)
        .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      setRepos(sorted)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRepos()
  }, [])

  const displayRepos = showAll ? repos : repos.slice(0, 9)

  return (
    <section id="github" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-100/50 dark:bg-white/[0.015]">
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
            Open Source
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4">
            GitHub <span className="gradient-text">Repositories</span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto mb-4">
            {repos.length > 0
              ? `${repos.length} public repositories, fetched live from GitHub.`
              : 'Live-fetched from GitHub.'}
          </p>
          <a
            href="https://github.com/prashant601"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
          >
            <Github size={15} />
            github.com/prashant601
            <ExternalLink size={12} />
          </a>
        </motion.div>

        {/* Stats bar */}
        {!loading && !error && repos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-6 mb-10"
          >
            {[
              { label: 'Public Repos', value: repos.length },
              { label: 'Total Stars', value: repos.reduce((a, r) => a + r.stargazers_count, 0) },
              { label: 'Total Forks', value: repos.reduce((a, r) => a + r.forks_count, 0) },
              {
                label: 'Languages',
                value: new Set(repos.filter((r) => r.language).map((r) => r.language)).size,
              },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Error state */}
        {error && (
          <div className="text-center py-16">
            <p className="text-zinc-500 dark:text-zinc-400 mb-4">Failed to load repositories.</p>
            <button
              onClick={fetchRepos}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20 transition-colors text-sm font-medium"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading
            ? Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)
            : displayRepos.map((repo, i) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 9) * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="gradient-border-card p-5 block group cursor-pointer hover:shadow-lg dark:hover:shadow-indigo-500/5 transition-all duration-300"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-zinc-100 dark:bg-white/[0.05] group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/10 transition-colors">
                      <Code2
                        size={16}
                        className="text-zinc-500 dark:text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                      />
                    </div>
                    <ExternalLink
                      size={14}
                      className="text-zinc-300 dark:text-zinc-600 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors"
                    />
                  </div>

                  {/* Name */}
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                    {repo.name}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-500 dark:text-zinc-500 text-xs leading-relaxed mb-4 line-clamp-2 min-h-[2.5rem]">
                    {repo.description || 'No description provided.'}
                  </p>

                  {/* Bottom row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <div className="flex items-center gap-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: getLangColor(repo.language) }}
                          />
                          <span className="text-xs text-zinc-500 dark:text-zinc-500">
                            {repo.language}
                          </span>
                        </div>
                      )}
                      {repo.stargazers_count > 0 && (
                        <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-500">
                          <Star size={11} />
                          <span className="text-xs">{repo.stargazers_count}</span>
                        </div>
                      )}
                      {repo.forks_count > 0 && (
                        <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-500">
                          <GitFork size={11} />
                          <span className="text-xs">{repo.forks_count}</span>
                        </div>
                      )}
                    </div>
                    <span className="text-xs text-zinc-400 dark:text-zinc-600">
                      {timeAgo(repo.updated_at)}
                    </span>
                  </div>
                </motion.a>
              ))}
        </div>

        {/* Show more / less */}
        {!loading && !error && repos.length > 9 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium text-sm transition-all"
            >
              {showAll ? 'Show Less' : `Show All ${repos.length} Repos`}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
