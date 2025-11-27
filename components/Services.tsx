'use client'

import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'
import { useEffect } from 'react'
import ScrollReveal from '@/lib/ScrollReveal'

interface Service {
  id: string
  titleKey: string
  descriptionKey: string
  icon: string
}

const services: Service[] = [
  {
    id: 'frontend',
    titleKey: 'services.frontend.title',
    descriptionKey: 'services.frontend.description',
    icon: '💻',
  },
  {
    id: 'spa',
    titleKey: 'services.spa.title',
    descriptionKey: 'services.spa.description',
    icon: '⚡',
  },
  {
    id: 'uiux',
    titleKey: 'services.uiux.title',
    descriptionKey: 'services.uiux.description',
    icon: '🎨',
  },
  {
    id: 'consulting',
    titleKey: 'services.consulting.title',
    descriptionKey: 'services.consulting.description',
    icon: '🔒',
  },
]

export default function Services() {
  const { language } = usePortfolio()

  useEffect(() => {
    ScrollReveal.reveal('.service-card', {
      delay: 200,
      distance: '30px',
      interval: 100,
    })
  }, [])

  return (
    <section id="services" className="py-24">
      <div className="section-container">
        <h2 className="section-title gradient-text mb-16">
          {getTranslation(language, 'services.title')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card group"
            >
              <div className="glass-card h-full hover:scale-105 hover:border-blue-600/50 dark:hover:border-blue-400/50 transition-smooth">
                <div className="text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {getTranslation(language, service.titleKey)}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {getTranslation(language, service.descriptionKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
