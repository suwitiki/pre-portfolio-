import { useRef } from 'react'

// React Bits-style Spotlight Card: a cursor-following radial highlight.
export default function SpotlightCard({ children, className = '' }) {
  const cardRef = useRef(null)

  const handleMove = (event) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`)
  }

  return <div ref={cardRef} className={`spotlight-card ${className}`} onMouseMove={handleMove}>{children}</div>
}
