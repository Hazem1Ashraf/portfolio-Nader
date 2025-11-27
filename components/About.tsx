'use client'

import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'
import { useEffect } from 'react'
import ScrollReveal from '@/lib/ScrollReveal'

const testimonials = [
  {
    image: '/testimonial-1.png',
    project: 'E-Commerce Dashboard',
    rating: 5,
  },
  {
    image: '/testimonial-2.png',
    project: 'Social Media App',
    rating: 5,
  },
  {
    image: '/testimonial-3.png',
    project: 'Security Toolkit',
    rating: 4.5,
  },
]

export default function About() {
  const { language } = usePortfolio()

  useEffect(() => {
    ScrollReveal.reveal('.about-card', {
      delay: 200,
      distance: '30px',
      interval: 100,
    })
  }, [])

  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="section-container">
        <h2 className="section-title gradient-text mb-16">
          {getTranslation(language, 'about.title')}
        </h2>

        <p className="text-center text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-16 leading-relaxed">
          {getTranslation(language, 'about.description')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="about-card glass-card hover:scale-105 transition-smooth group">
            <div className="text-4xl mb-4">💻</div>
            <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {getTranslation(language, 'about.frontend')}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {getTranslation(language, 'about.frontendDesc')}
            </p>
          </div>

          <div className="about-card glass-card hover:scale-105 transition-smooth group">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {getTranslation(language, 'about.security')}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {getTranslation(language, 'about.securityDesc')}
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center gradient-text">
            {getTranslation(language, 'about.skillsTitle')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Angular', 'TypeScript', 'React', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind', 'RxJS'].map((skill) => (
              <div key={skill} className="glass-card p-4 text-center hover:scale-105 transition-transform">
                <p className="font-semibold text-blue-600 dark:text-blue-400">{skill}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-8 text-center gradient-text">
            {getTranslation(language, 'about.testimonials')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <div key={index} className="about-card glass-card text-center hover:scale-105 transition-smooth">
                <img 
                  src={item.image || '/placeholder.svg'} 
                  alt={item.project}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="font-bold text-lg mb-2">{item.project}</h4>
                <div className="flex justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < Math.floor(item.rating) ? 'text-yellow-400 text-lg' : 'text-slate-300 text-lg'}>
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{item.rating}/5</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
