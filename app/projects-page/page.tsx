'use client'

import TopNavbar from '@/components/TopNavbar'
import Projects from '@/components/Projects'
import Footer from '@/components/Footer'
import { useEffect } from 'react'
import ScrollReveal from '@/lib/ScrollReveal'

export default function ProjectsPage() {
  useEffect(() => {
    ScrollReveal.reveal('[data-scroll]', {
      delay: 200,
      distance: '30px',
      interval: 100,
    })
  }, [])

  return (
    <main className="w-full overflow-x-hidden pt-20">
      <TopNavbar />
      <Projects />
      <Footer />
    </main>
  )
}
