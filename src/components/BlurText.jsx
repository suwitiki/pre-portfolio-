import { useEffect, useRef } from 'react'

// React Bits-style text reveal, using IntersectionObserver and CSS blur transitions.
export default function BlurText({ children, className = '' }) {
  const textRef = useRef(null)

  useEffect(() => {
    const element = textRef.current
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.classList.add('blur-visible')
    }, { threshold: 0.3 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <span ref={textRef} className={`blur-text ${className}`}>{children}</span>
}
