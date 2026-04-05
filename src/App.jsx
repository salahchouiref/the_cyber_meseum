import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import SlideNav from './components/SlideNav'
import ProgressBar from './components/ProgressBar'
import FullscreenToggle from './components/FullscreenToggle'

// Import all slides
import Slide01 from './slides/Slide01_Hook'
import Slide02 from './slides/Slide02_WhatAreVulns'
import Slide03 from './slides/Slide03_SQLInjection'
import Slide04 from './slides/Slide04_XSS'
import Slide05 from './slides/Slide05_IDOR'
import Slide06 from './slides/Slide06_OtherVulns'
import Slide07 from './slides/Slide07_Pattern'
import Slide08 from './slides/Slide08_Lessons'
import Slide09 from './slides/Slide09_Closing'

const slides = [
  Slide01, Slide02, Slide03, Slide04, Slide05,
  Slide06, Slide07, Slide08, Slide09
]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1) // 1 = forward, -1 = backward

  const goTo = useCallback((index) => {
    if (index < 0 || index >= slides.length) return
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }, [current])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') goTo(current + 1)
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goTo(current - 1)
      
      // Jump to slide via 1-9 keys
      const digit = parseInt(e.key)
      if (digit >= 1 && digit <= 9) {
        goTo(digit - 1)
      }

      // Fullscreen toggle with F key
      if (e.key === 'f' || e.key === 'F') {
        const elem = document.documentElement
        if (!document.fullscreenElement) {
          if (elem.requestFullscreen) {
            elem.requestFullscreen()
          } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen()
          }
        } else {
          if (document.exitFullscreen) {
            document.exitFullscreen()
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen()
          }
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [current, goTo])

  const SlideComponent = slides[current]

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <ProgressBar current={current} total={slides.length} />

      <AnimatePresence mode="wait" custom={direction}>
        <SlideComponent key={current} direction={direction} />
      </AnimatePresence>

      <SlideNav
        current={current}
        total={slides.length}
        onPrev={() => goTo(current - 1)}
        onNext={() => goTo(current + 1)}
        onDot={(i) => goTo(i)}
      />

      <FullscreenToggle />
    </div>
  )
}
