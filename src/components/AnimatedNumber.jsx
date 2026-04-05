import { useEffect, useState, useRef } from 'react'

export default function AnimatedNumber({ target, duration = 2000, prefix = '', suffix = '', style }) {
  const [value, setValue] = useState(0)
  const ref = useRef()
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasStarted(true)
        observer.unobserve(entry.target)
      }
    }, { once: true })

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!hasStarted) return
    let startTime
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease out cubic
      setValue(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [hasStarted, target, duration])

  return (
    <span ref={ref} style={style}>
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  )
}
