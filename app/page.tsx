import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import GitHubRepos from '@/components/GitHubRepos'
import Achievements from '@/components/Achievements'
import CTA from '@/components/CTA'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-zinc-50 dark:bg-[#09090b] min-h-screen">
      <Navbar />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <GitHubRepos />
      <Achievements />
      <CTA />
      <Contact />
      <Footer />
    </main>
  )
}
