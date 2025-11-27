interface ScrollRevealConfig {
  delay?: number
  distance?: string
  duration?: number
  origin?: 'left' | 'right' | 'top' | 'bottom'
  interval?: number
  easing?: string
}

const ScrollReveal = {
  reveal: (selector: string, config: ScrollRevealConfig = {}) => {
    const {
      delay = 0,
      distance = '30px',
      duration = 800,
      origin = 'bottom',
      interval = 100,
      easing = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    } = config

    const elements = document.querySelectorAll(selector)

    elements.forEach((element, index) => {
      const el = element as HTMLElement

      let translateX = '0'
      let translateY = '0'

      if (origin === 'left') translateX = `-${distance}`
      if (origin === 'right') translateX = distance
      if (origin === 'top') translateY = `-${distance}`
      if (origin === 'bottom') translateY = distance

      el.style.opacity = '0'
      el.style.transform = `translate(${translateX}, ${translateY})`
      el.style.transition = `all ${duration}ms ${easing}`

      const elementDelay = delay + index * interval

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.style.opacity = '1'
              el.style.transform = 'translate(0, 0)'
            }, elementDelay)
            observer.unobserve(el)
          }
        })
      }, { threshold: 0.1 })

      observer.observe(el)
    })
  },
}

export default ScrollReveal
