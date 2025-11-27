'use client'

import TopNavbar from '@/components/TopNavbar'
import About from '@/components/About'
import Footer from '@/components/Footer'
import { useEffect } from 'react'
import ScrollReveal from '@/lib/ScrollReveal'

export default function AboutPage() {
  useEffect(() => {
    ScrollReveal.reveal('.about-card', {
      delay: 200,
      distance: '30px',
      interval: 100,
    })
  }, [])

  return (
    <main className="w-full overflow-x-hidden pt-20">
      <TopNavbar />
      <About />
      <Footer />
    </main>
  )
}
