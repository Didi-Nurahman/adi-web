'use client'

import { useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: React.ReactNode
  className?: string
  /**
   * Tailwind transform/opacity classes when visible
   * Default: fade-in + translate-y-0
   */
  visibleClassName?: string
  /**
   * Tailwind transform/opacity classes when hidden
   * Default: opacity-0 translate-y-6
   */
  hiddenClassName?: string
  /**
   * Transition duration in ms
   */
  durationMs?: number
  /**
   * Transition delay in ms
   */
  delayMs?: number
  /**
   * Intersection threshold (0..1)
   */
  threshold?: number
  /**
   * Root margin for triggering earlier/later
   */
  rootMargin?: string
  /**
   * If true, animate only once
   */
  once?: boolean
}

export default function Reveal({
  children,
  className = '',
  visibleClassName = 'opacity-100 translate-y-0',
  hiddenClassName = 'opacity-0 translate-y-8',
  durationMs = 2000,
  delayMs = 0,
  threshold = 0.2,
  rootMargin = '0px 0px -5% 0px',
  once = true,
}: RevealProps) {
  const [isVisible, setIsVisible] = useState(false)
  const hasAnimatedRef = useRef(false)
  const ref = useRef<HTMLDivElement>(null)
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (once) {
              hasAnimatedRef.current = true
            }
          } else if (!once && !hasAnimatedRef.current) {
            setIsVisible(false)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.unobserve(element)
  }, [once, threshold, rootMargin])

  return (
    <div
      ref={ref}
      className={[
        'transform transition-all ease-out will-change-transform',
        `duration-[${durationMs}ms]`,
        delayMs ? `delay-[${delayMs}ms]` : '',
        (hasMounted ? (isVisible ? visibleClassName : hiddenClassName) : visibleClassName),
        className,
      ].join(' ').trim()}
    >
      {children}
    </div>
  )
}


