'use client'

import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const { language, theme, toggleLanguage, toggleTheme } = usePortfolio()

  if (!mounted) {
    return (
      <nav className="fixed top-0 w-full z-50 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">Portfolio</div>
          </div>
        </div>
      </nav>
    )
  }

  const navItems = [
    { id: 'about', label: getTranslation(language, 'nav.about') },
    { id: 'skills', label: getTranslation(language, 'nav.skills') },
    { id: 'projects', label: getTranslation(language, 'nav.projects') },
    { id: 'services', label: getTranslation(language, 'nav.services') },
    { id: 'contact', label: getTranslation(language, 'nav.contact'), href: '/contact' },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">Portfolio</div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href || `#${item.id}`}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-200/50 dark:bg-slate-700/50 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg bg-slate-200/50 dark:bg-slate-700/50 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors font-semibold text-xs md:text-sm"
              aria-label="Toggle language"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-200/50 dark:bg-slate-700/50 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2 border-t border-slate-200 dark:border-slate-700 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href || `#${item.id}`}
                className="block px-4 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
