'use client'

import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'
import { useState, useEffect } from 'react'

const getIcon = (sectionId: string) => {
  const icons: { [key: string]: string } = {
    hero: '🏠',
    about: 'ℹ️',
    skills: '⚡',
    projects: '📁',
    services: '🎯',
  }
  return icons[sectionId] || '●'
}

export default function SideNavbar() {
  const [mounted, setMounted] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { language } = usePortfolio()

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'services']
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section)
        if (!element) return false
        const rect = element.getBoundingClientRect()
        return rect.top <= 100 && rect.bottom >= 100
      })
      if (currentSection) setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!mounted) return null

  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: getTranslation(language, 'nav.about') },
    { id: 'skills', label: getTranslation(language, 'nav.skills') },
    { id: 'projects', label: getTranslation(language, 'nav.projects') },
    { id: 'services', label: getTranslation(language, 'nav.services') },
  ]

  const handleClick = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(id)
    }
  }

  return (
    <aside className="hidden lg:fixed lg:right-8 lg:top-1/2 lg:-translate-y-1/2 lg:flex flex-col gap-8 z-40">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => handleClick(section.id)}
          className={`relative group transition-all duration-300 ${
            activeSection === section.id ? 'scale-125' : 'scale-100 hover:scale-110'
          }`}
          title={section.label}
        >
          <div
            className={`w-12 h-12 rounded-full transition-all duration-300 flex items-center justify-center text-xl ${
              activeSection === section.id
                ? 'bg-blue-600 dark:bg-blue-400 shadow-lg shadow-blue-600/50'
                : 'bg-slate-200 dark:bg-slate-700 hover:bg-blue-400 dark:hover:bg-blue-500'
            }`}
          >
            {getIcon(section.id)}
          </div>
          <span className="absolute right-16 px-3 py-1 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            {section.label}
          </span>
        </button>
      ))}
    </aside>
  )
}
