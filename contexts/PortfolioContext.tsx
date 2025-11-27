'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'

type Language = 'en' | 'ar'
type Theme = 'light' | 'dark'

interface PortfolioContextType {
  language: Language
  theme: Theme
  toggleLanguage: () => void
  toggleTheme: () => void
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined)

export default function PortfolioProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [theme, setTheme] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedLanguage = (localStorage.getItem('portfolio-language') as Language) || 'en'
    const savedTheme = (localStorage.getItem('portfolio-theme') as Theme) || 'dark'
    
    setLanguage(savedLanguage)
    setTheme(savedTheme)
    
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    
    document.documentElement.setAttribute('dir', savedLanguage === 'ar' ? 'rtl' : 'ltr')
  }, [])

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'ar' : 'en'
    setLanguage(newLanguage)
    localStorage.setItem('portfolio-language', newLanguage)
    document.documentElement.setAttribute('dir', newLanguage === 'ar' ? 'rtl' : 'ltr')
  }

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('portfolio-theme', newTheme)
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <PortfolioContext.Provider value={{ language, theme, toggleLanguage, toggleTheme }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio must be used within PortfolioProvider')
  }
  return context
}
