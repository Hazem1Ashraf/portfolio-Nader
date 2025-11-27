'use client'

import { usePortfolio } from '@/contexts/PortfolioContext'
import { getTranslation } from '@/lib/translations'
import { useEffect, useState } from 'react'
import ScrollReveal from '@/lib/ScrollReveal'

interface ContactProps {
  fullPage?: boolean
}

export default function Contact({ fullPage = false }: ContactProps) {
  const { language } = usePortfolio()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    ScrollReveal.reveal('.contact-form', {
      delay: 200,
      distance: '30px',
    })
  }, [])

  const validateForm = () => {
    const newErrors = { name: '', email: '', message: '' }
    let isValid = true

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
      isValid = false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
      isValid = false
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setStatus('idle')

    // EmailJS configuration - Replace with your actual keys
    const SERVICE_ID = 'service_xxxxxx'
    const TEMPLATE_ID = 'template_xxxxxx'
    const PUBLIC_KEY = 'xxxxxx'

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id: PUBLIC_KEY,
          template_params: {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
          },
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 5000)
      }
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    } finally {
      setLoading(false)
    }
  }

  const containerClass = fullPage ? 'section-container' : 'section-container max-w-3xl'

  return (
    <section id="contact" className={fullPage ? '' : 'py-24 bg-slate-50 dark:bg-slate-900/50'}>
      <div className={containerClass}>
        <h2 className="section-title gradient-text mb-4">
          {getTranslation(language, 'contact.title')}
        </h2>

        <p className="text-center text-slate-600 dark:text-slate-300 text-lg mb-12">
          {getTranslation(language, 'contact.description')}
        </p>

        <form onSubmit={handleSubmit} className="contact-form space-y-6">
          <div>
            <div className="glass-card">
              <input
                type="text"
                name="name"
                placeholder={getTranslation(language, 'contact.name')}
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full bg-transparent outline-none text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 ${
                  errors.name ? 'border-red-500' : ''
                }`}
              />
            </div>
            {errors.name && <p className="text-red-400 text-sm mt-2">{errors.name}</p>}
          </div>

          <div>
            <div className="glass-card">
              <input
                type="email"
                name="email"
                placeholder={getTranslation(language, 'contact.email')}
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full bg-transparent outline-none text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 ${
                  errors.email ? 'border-red-500' : ''
                }`}
              />
            </div>
            {errors.email && <p className="text-red-400 text-sm mt-2">{errors.email}</p>}
          </div>

          <div>
            <div className="glass-card">
              <textarea
                name="message"
                placeholder={getTranslation(language, 'contact.message')}
                value={formData.message}
                onChange={handleInputChange}
                rows={6}
                className="w-full bg-transparent outline-none text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 resize-none"
              />
            </div>
            {errors.message && <p className="text-red-400 text-sm mt-2">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="button-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? getTranslation(language, 'contact.sending') : getTranslation(language, 'contact.send')}
          </button>

          {status === 'success' && (
            <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-600 dark:text-green-400 font-semibold text-center animate-fadeIn">
              {getTranslation(language, 'contact.success')}
            </div>
          )}

          {status === 'error' && (
            <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 font-semibold text-center animate-fadeIn">
              {getTranslation(language, 'contact.error')}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
