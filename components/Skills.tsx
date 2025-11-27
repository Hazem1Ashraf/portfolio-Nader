'use client'

import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'
import { useEffect, useState } from 'react'
import ScrollReveal from '@/lib/ScrollReveal'

interface SkillItem {
  name: string
  level: number
  category: 'frontend' | 'security'
}

const skillsData: SkillItem[] = [
  { name: 'angular', level: 95, category: 'frontend' },
  { name: 'typescript', level: 90, category: 'frontend' },
  { name: 'html', level: 95, category: 'frontend' },
  { name: 'css', level: 90, category: 'frontend' },
  { name: 'javascript', level: 93, category: 'frontend' },
  { name: 'pentesting', level: 85, category: 'security' },
  { name: 'auditing', level: 88, category: 'security' },
  { name: 'cryptography', level: 80, category: 'security' },
]

export default function Skills() {
  const { language } = usePortfolio()
  const [animatedSkills, setAnimatedSkills] = useState<boolean[]>(Array(skillsData.length).fill(false))

  useEffect(() => {
    ScrollReveal.reveal('.skill-item', {
      delay: 200,
      distance: '30px',
      interval: 50,
    })

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setAnimatedSkills((prev) => {
            const newState = [...prev]
            newState[index] = true
            return newState
          })
        }
      })
    }

    const observer = new IntersectionObserver(handleIntersection, { threshold: 0.5 })
    document.querySelectorAll('.skill-item').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const frontendSkills = skillsData.filter((s) => s.category === 'frontend')
  const securitySkills = skillsData.filter((s) => s.category === 'security')

  const renderSkillBar = (skill: SkillItem, index: number) => (
    <div key={skill.name} className="skill-item space-y-2">
      <div className="flex justify-between items-center">
        <span className="font-semibold text-sm">
          {getTranslation(language, `skills.${skill.name}`)}
        </span>
        <span className="text-blue-600 dark:text-blue-400 font-bold">{skill.level}%</span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-1000 ease-out`}
          style={{
            width: animatedSkills[skillsData.indexOf(skill)] ? `${skill.level}%` : '0%',
          }}
        />
      </div>
    </div>
  )

  return (
    <section id="skills" className="py-24">
      <div className="section-container">
        <h2 className="section-title gradient-text mb-16">
          {getTranslation(language, 'skills.title')}
        </h2>

        <div className="space-y-12">
          <div>
            <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-8">
              {getTranslation(language, 'skills.frontend')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {frontendSkills.map((skill, index) => renderSkillBar(skill, index))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-8">
              {getTranslation(language, 'skills.security')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {securitySkills.map((skill, index) => renderSkillBar(skill, skillsData.indexOf(skill)))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
