'use client'

import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'
import { useEffect, useState } from 'react'
import ScrollReveal from '@/lib/ScrollReveal'
import Link from 'next/link'

export default function Hero() {
  const { language } = usePortfolio()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    ScrollReveal.reveal('.hero-content', {
      delay: 200,
      distance: '30px',
      origin: 'left',
    })
    ScrollReveal.reveal('.hero-image', {
      delay: 400,
      distance: '30px',
      origin: 'right',
    })
  }, [])

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 md:pt-0">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="hero-content space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <p className="text-blue-600 font-semibold text-lg animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
                {getTranslation(language, 'hero.greeting')}
              </p>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="gradient-text block animate-slideInLeft" style={{ animationDelay: '0.4s' }}>
                  {getTranslation(language, 'hero.title')}
                </span>
              </h1>
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl animate-slideInLeft" style={{ animationDelay: '0.6s' }}>
              {getTranslation(language, 'hero.bio')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-8 animate-slideInLeft" style={{ animationDelay: '0.8s' }}>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary group overflow-hidden relative inline-block"
              >
                <span className="relative z-10">{getTranslation(language, 'hero.downloadCV')}</span>
                <div className="absolute inset-0 bg-blue-600/50 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </a>
              
             <Link
  href="/contact"
  className="relative inline-flex items-center justify-center px-6 py-3 
             overflow-hidden group border border-blue-600 rounded-lg
             text-blue-600 font-medium transition-colors duration-300"
>
  <span className="relative z-10">
    {getTranslation(language, 'hero.contactMe')}
  </span>

  {/* Hover Background Animation */}
  <div
    className="absolute inset-0 bg-blue-600/10 
               -translate-x-full group-hover:translate-x-0 
               transition-transform duration-300"
  />
</Link>

            </div>
          </div>

          <div className="hero-image flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96 group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-500 animate-glow" />
              <div className="relative bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-3xl border border-blue-600/20 flex items-center justify-center overflow-hidden backdrop-blur-sm hover:border-blue-600/40 transition-colors duration-300">
                <img
                  src="/professional-developer-portrait.png"
                  alt="Professional Developer"
                  className="w-full h-full object-cover animate-float"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
