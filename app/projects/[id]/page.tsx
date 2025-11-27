'use client'

import { useParams, useRouter } from 'next/navigation'
import TopNavbar from '@/components/TopNavbar'
import Footer from '@/components/Footer'
import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'

interface ProjectDetail {
  id: string
  titleKey: string
  descriptionKey: string
  image: string
  tags: string[]
  detailedDescriptionKey: string
  techStackKey: string[]
  linksKey: string
}

const projectsData: Record<string, ProjectDetail> = {
  ecommerce: {
    id: 'ecommerce',
    titleKey: 'projects.ecommerce.title',
    descriptionKey: 'projects.ecommerce.description',
    image: '/e-commerce-dashboard.png',
    tags: ['Angular', 'TypeScript', 'RxJS'],
    detailedDescriptionKey: 'projects.ecommerce.detailed',
    techStackKey: ['Angular 16+', 'TypeScript', 'RxJS', 'NgRx', 'Tailwind CSS'],
    linksKey: 'View Project',
  },
  socialmedia: {
    id: 'socialmedia',
    titleKey: 'projects.socialmedia.title',
    descriptionKey: 'projects.socialmedia.description',
    image: '/social-media-app-interface.png',
    tags: ['Angular', 'CSS3', 'Responsive'],
    detailedDescriptionKey: 'projects.socialmedia.detailed',
    techStackKey: ['Angular', 'RxJS', 'CSS3', 'Responsive Design', 'Animations'],
    linksKey: 'Visit Live',
  },
  portfolio: {
    id: 'portfolio',
    titleKey: 'projects.portfolio.title',
    descriptionKey: 'projects.portfolio.description',
    image: '/portfolio-website-showcase.png',
    tags: ['Next.js', 'Tailwind', 'React'],
    detailedDescriptionKey: 'projects.portfolio.detailed',
    techStackKey: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Dark Mode'],
    linksKey: 'Source Code',
  },
  cybersecurity: {
    id: 'cybersecurity',
    titleKey: 'projects.cybersecurity.title',
    descriptionKey: 'projects.cybersecurity.description',
    image: '/cyber-security-tools.jpg',
    tags: ['Security', 'Penetration', 'Tools'],
    detailedDescriptionKey: 'projects.cybersecurity.detailed',
    techStackKey: ['Python', 'Burp Suite', 'Kali Linux', 'OWASP', 'Network Analysis'],
    linksKey: 'Learn More',
  },
  company: {
    id: 'company',
    titleKey: 'projects.company.title',
    descriptionKey: 'projects.company.description',
    image: '/modern-company-website.png',
    tags: ['Enterprise', 'SEO', 'Performance'],
    detailedDescriptionKey: 'projects.company.detailed',
    techStackKey: ['Next.js', 'Headless CMS', 'SEO Optimization', 'Performance Tuning', 'Analytics'],
    linksKey: 'Visit Site',
  },
}

export default function ProjectDetails() {
  const params = useParams()
  const router = useRouter()
  const { language } = usePortfolio()
  const projectId = params.id as string

  const project = projectsData[projectId]

  if (!project) {
    return (
      <main className="w-full min-h-screen bg-white dark:bg-slate-900">
        <TopNavbar />
        <div className="section-container py-24 text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <button
            onClick={() => router.push('/')}
            className="button-primary mt-8"
          >
            Back to Home
          </button>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="w-full overflow-x-hidden bg-white dark:bg-slate-900">
      <TopNavbar />
      
      <section className="py-20 bg-gradient-to-b from-blue-50 dark:from-slate-800 to-transparent">
        <div className="section-container">
          <button
            onClick={() => router.back()}
            className="text-blue-600 dark:text-blue-400 hover:underline mb-8 flex items-center gap-2"
          >
            ← Back
          </button>
          
          <h1 className="section-title gradient-text mb-6">
            {getTranslation(language, project.titleKey)}
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-12 max-w-3xl">
            {getTranslation(language, project.descriptionKey)}
          </p>

          <div className="mb-12">
            <img
              src={project.image || "/placeholder.svg"}
              alt={getTranslation(language, project.titleKey)}
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">Overview</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                {getTranslation(language, project.descriptionKey)}
              </p>
              
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-blue-600/20 text-blue-600 dark:bg-blue-400/20 dark:text-blue-400 rounded-full font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card">
              <h3 className="text-2xl font-bold mb-6">Tech Stack</h3>
              <ul className="space-y-3">
                {project.techStackKey.map((tech) => (
                  <li key={tech} className="flex items-start gap-3">
                    <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                    <span className="text-slate-700 dark:text-slate-200">{tech}</span>
                  </li>
                ))}
              </ul>
              
              <button className="button-primary w-full mt-8">
                {project.linksKey}
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
