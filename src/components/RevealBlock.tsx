import { useScrollReveal } from '../hooks/useScrollReveal'

type Props = {
  children: React.ReactNode
  delay?: number
  className?: string
  distance?: number
}

export function RevealBlock({ children, delay = 0, className = '', distance = 24 }: Props) {
  const { ref, visible } = useScrollReveal()

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : `translateY(${distance}px)`,
        transition: 'opacity 0.65s ease, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
