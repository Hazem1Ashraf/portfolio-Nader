'use client'

import TopNavbar from '@/components/TopNavbar'
import SideNavbar from '@/components/SideNavbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import FeaturedProjects from '@/components/FeaturedProjects'
import Services from '@/components/Services'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <TopNavbar />
      <SideNavbar />
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Services />
      <Footer />
    </main>
  )
}
