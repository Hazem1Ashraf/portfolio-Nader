'use client'

import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import ScrollReveal from '@/lib/ScrollReveal'

interface Project {
  id: string
  titleKey: string
  descriptionKey: string
  image: string
  tags: string[]
  category: 'frontend' | 'security'
}

const projects: Project[] = [
  {
    id: 'ecommerce',
    titleKey: 'projects.ecommerce.title',
    descriptionKey: 'projects.ecommerce.description',
    image: '/e-commerce-dashboard.png',
    tags: ['Angular', 'TypeScript', 'RxJS'],
    category: 'frontend',
  },
  {
    id: 'socialmedia',
    titleKey: 'projects.socialmedia.title',
    descriptionKey: 'projects.socialmedia.description',
    image: '/social-media-app-interface.png',
    tags: ['Angular', 'CSS3', 'Responsive'],
    category: 'frontend',
  },
  {
    id: 'portfolio',
    titleKey: 'projects.portfolio.title',
    descriptionKey: 'projects.portfolio.description',
    image: '/portfolio-website-showcase.png',
    tags: ['Next.js', 'React', 'Tailwind'],
    category: 'frontend',
  },
  {
    id: 'cybersecurity',
    titleKey: 'projects.cybersecurity.title',
    descriptionKey: 'projects.cybersecurity.description',
    image: '/cyber-security-tools.jpg',
    tags: ['Security', 'Penetration', 'Tools'],
    category: 'security',
  },
  {
    id: 'securityaudit',
    titleKey: 'projects.securityaudit.title',
    descriptionKey: 'projects.securityaudit.description',
    image: '/security-audit.jpg',
    tags: ['Audit', 'Analysis', 'Report'],
    category: 'security',
  },
]

export default function Projects() {
  const { language } = usePortfolio()
  const router = useRouter()

  useEffect(() => {
    ScrollReveal.reveal('.project-card', {
      delay: 200,
      distance: '30px',
      interval: 100,
    })
  }, [])

  const handleViewMore = (projectId: string) => {
    router.push(`/projects/${projectId}`)
  }

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="section-container">
        <h2 className="section-title gradient-text mb-16">
          {getTranslation(language, 'projects.title')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 h-48 md:h-56">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={getTranslation(language, project.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <button 
                    onClick={() => handleViewMore(project.id)}
                    className="text-white font-semibold group-hover:translate-y-0 translate-y-4 transition-transform duration-300 hover:gap-2 flex items-center gap-1"
                  >
                    {getTranslation(language, 'projects.viewMore')} <span>→</span>
                  </button>
                </div>
              </div>

              <div className="glass-card group-hover:border-blue-600/50 dark:group-hover:border-blue-400/50 transition-colors">
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {getTranslation(language, project.titleKey)}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed">
                  {getTranslation(language, project.descriptionKey)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-blue-600/20 text-blue-600 dark:bg-blue-400/20 dark:text-blue-400 rounded-full hover:bg-blue-600/30 dark:hover:bg-blue-400/30 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
