'use client'

import TopNavbar from '@/components/TopNavbar'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'

export default function ContactPage() {
  return (
    <main className="w-full overflow-x-hidden pt-20">
      <TopNavbar />
      <section className="py-24 bg-white dark:bg-slate-900 min-h-screen">
        <Contact fullPage />
      </section>
      <Footer />
    </main>
  )
}
