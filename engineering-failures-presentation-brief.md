# Engineering Failures & Lessons Learned
## React + Framer Motion Presentation Website — Agent Build Brief

---

## Project Overview

Build a **full-screen, slide-based presentation website** using React and Framer Motion. It should feel like a premium software engineering conference talk — dark, cinematic, technically credible. Think "a senior engineer's TED talk rendered as a website." Each "slide" is a full-viewport section navigated by keyboard arrows and on-screen controls. The aesthetic is **dark editorial**: deep blacks, sharp monospace accents, blood-red danger highlights, and clean sans-serif body type.

---

## Aesthetic Direction

- **Theme**: Dark editorial / cybersecurity war room
- **Background**: Near-black (`#0a0a0a`) with very subtle noise texture via SVG filter
- **Accent color**: `#e63946` (alert red) for vulnerability tags and danger callouts
- **Secondary accent**: `#00b4d8` (terminal cyan) for code, sources, and data
- **Text**: White primaries, `#888` secondaries
- **Fonts**:
  - Display / headings: `"DM Serif Display"` (Google Fonts) — cinematic weight
  - Monospace / code / badges: `"JetBrains Mono"` (Google Fonts) — technical credibility
  - Body: `"Inter"` — only for slide body text where readability is paramount
- **Motion philosophy**: Cinematic, intentional. Each slide transition is a full-page choreography. Content enters in staggered waves. Numbers count up. Nothing just "appears."

---

## Tech Stack

```
react
framer-motion
react-router-dom (optional, for URL-based slides)
```

Install fonts via Google Fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500&display=swap" rel="stylesheet">
```

---

## Agent Steps

### Step 1 — Project Structure

Create the following file structure:

```
src/
  components/
    SlideWrapper.jsx        # full-screen slide container with nav logic
    SlideNav.jsx            # bottom navigation dots + arrow controls
    ProgressBar.jsx         # top linear progress bar
    VulnBadge.jsx           # red monospace badge (e.g. "SQL Injection")
    CompanyBadge.jsx        # cyan monospace badge (e.g. "Equifax")
    LossBadge.jsx           # red pill for financial loss
    AnimatedNumber.jsx      # counts up to a target number on mount
    CaseCard.jsx            # root cause / lesson card pair
    SourceLine.jsx          # small citation line at bottom of slide
    SlideBackground.jsx     # shared noise-textured dark background
  slides/
    Slide01_Hook.jsx
    Slide02_WhatAreVulns.jsx
    Slide03_SQLInjection.jsx
    Slide04_XSS.jsx
    Slide05_IDOR.jsx
    Slide06_OtherVulns.jsx
    Slide07_Pattern.jsx
    Slide08_Lessons.jsx
    Slide09_Closing.jsx
  App.jsx
  main.jsx
  index.css
```

---

### Step 2 — Global Styles (`index.css`)

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html, body, #root {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #0a0a0a;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
}

:root {
  --red: #e63946;
  --cyan: #00b4d8;
  --bg: #0a0a0a;
  --bg2: #111111;
  --bg3: #1a1a1a;
  --border: rgba(255,255,255,0.07);
  --text-primary: #ffffff;
  --text-secondary: #888888;
  --text-muted: #444444;
}
```

---

### Step 3 — App.jsx (slide router)

```jsx
import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import SlideNav from './components/SlideNav'
import ProgressBar from './components/ProgressBar'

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
    </div>
  )
}
```

---

### Step 4 — Slide Transition Variants (shared)

Define these in a `src/variants.js` file and import in all slides:

```js
export const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '100vw' : '-100vw',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 35 },
      opacity: { duration: 0.2 },
    },
  },
  exit: (direction) => ({
    x: direction > 0 ? '-100vw' : '100vw',
    opacity: 0,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 35 },
      opacity: { duration: 0.15 },
    },
  }),
}

// Stagger children container
export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
}

// Fade up for each child
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

// Fade in only
export const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.5 },
  },
}

// Scale up from center
export const scaleUp = {
  hidden: { opacity: 0, scale: 0.88 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}
```

---

### Step 5 — SlideWrapper Component

```jsx
// src/components/SlideWrapper.jsx
import { motion } from 'framer-motion'
import { slideVariants } from '../variants'

export default function SlideWrapper({ children, direction }) {
  return (
    <motion.div
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        overflow: 'hidden',
      }}
    >
      {/* Noise texture overlay */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.035, pointerEvents: 'none' }}>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {children}
    </motion.div>
  )
}
```

---

### Step 6 — AnimatedNumber Component

```jsx
// src/components/AnimatedNumber.jsx
import { useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function AnimatedNumber({ target, duration = 2000, prefix = '', suffix = '', style }) {
  const [value, setValue] = useState(0)
  const ref = useRef()
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let startTime
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease out cubic
      setValue(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target, duration])

  return (
    <span ref={ref} style={style}>
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  )
}
```

---

### Step 7 — VulnBadge, CompanyBadge, LossBadge Components

```jsx
// src/components/VulnBadge.jsx
export default function VulnBadge({ label }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '11px',
      fontWeight: 500,
      color: '#e63946',
      background: 'rgba(230,57,70,0.12)',
      border: '1px solid rgba(230,57,70,0.3)',
      borderRadius: '4px',
      padding: '3px 10px',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    }}>
      {label}
    </span>
  )
}

// src/components/CompanyBadge.jsx
export default function CompanyBadge({ label }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '11px',
      fontWeight: 500,
      color: '#00b4d8',
      background: 'rgba(0,180,216,0.1)',
      border: '1px solid rgba(0,180,216,0.25)',
      borderRadius: '4px',
      padding: '3px 10px',
      letterSpacing: '0.05em',
    }}>
      {label}
    </span>
  )
}

// src/components/LossBadge.jsx
export default function LossBadge({ label }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '11px',
      fontWeight: 500,
      color: '#ffffff',
      background: '#e63946',
      borderRadius: '4px',
      padding: '3px 10px',
      letterSpacing: '0.04em',
    }}>
      {label}
    </span>
  )
}
```

---

### Step 8 — ProgressBar Component

```jsx
// src/components/ProgressBar.jsx
import { motion } from 'framer-motion'

export default function ProgressBar({ current, total }) {
  const progress = ((current + 1) / total) * 100

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      height: '2px', background: 'rgba(255,255,255,0.06)',
      zIndex: 100,
    }}>
      <motion.div
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        style={{ height: '100%', background: 'var(--red)', transformOrigin: 'left' }}
      />
    </div>
  )
}
```

---

### Step 9 — SlideNav Component

```jsx
// src/components/SlideNav.jsx
import { motion } from 'framer-motion'

export default function SlideNav({ current, total, onPrev, onNext, onDot }) {
  return (
    <div style={{
      position: 'fixed', bottom: '28px', left: 0, right: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: '16px', zIndex: 100,
    }}>
      <button onClick={onPrev} disabled={current === 0}
        style={{
          background: 'transparent', border: '1px solid rgba(255,255,255,0.15)',
          color: current === 0 ? '#333' : '#888', borderRadius: '50%',
          width: '32px', height: '32px', cursor: current === 0 ? 'default' : 'pointer',
          fontFamily: 'monospace', fontSize: '14px', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          transition: 'border-color 0.2s, color 0.2s',
        }}>
        ←
      </button>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {Array.from({ length: total }).map((_, i) => (
          <motion.button
            key={i}
            onClick={() => onDot(i)}
            animate={{
              width: i === current ? 20 : 6,
              background: i === current ? '#e63946' : 'rgba(255,255,255,0.2)',
            }}
            transition={{ duration: 0.3 }}
            style={{
              height: '6px', borderRadius: '3px',
              border: 'none', cursor: 'pointer', padding: 0,
            }}
          />
        ))}
      </div>

      <button onClick={onNext} disabled={current === total - 1}
        style={{
          background: 'transparent', border: '1px solid rgba(255,255,255,0.15)',
          color: current === total - 1 ? '#333' : '#888', borderRadius: '50%',
          width: '32px', height: '32px', cursor: current === total - 1 ? 'default' : 'pointer',
          fontFamily: 'monospace', fontSize: '14px', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          transition: 'border-color 0.2s, color 0.2s',
        }}>
        →
      </button>
    </div>
  )
}
```

---

### Step 10 — CaseCard Component

```jsx
// src/components/CaseCard.jsx
import { motion } from 'framer-motion'
import { fadeUp } from '../variants'

export default function CaseCard({ title, items }) {
  return (
    <motion.div variants={fadeUp} style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '10px',
      padding: '20px 24px',
      flex: 1,
    }}>
      <p style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px',
        fontWeight: 500,
        color: '#555',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '12px',
      }}>
        {title}
      </p>
      {items.map((item, i) => (
        <p key={i} style={{
          fontSize: '14px',
          color: '#ccc',
          lineHeight: 1.6,
          marginBottom: i < items.length - 1 ? '8px' : 0,
        }}>
          {item}
        </p>
      ))}
    </motion.div>
  )
}
```

---

### Step 11 — SourceLine Component

```jsx
// src/components/SourceLine.jsx
export default function SourceLine({ sources }) {
  return (
    <p style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '10px',
      color: '#333',
      marginTop: '24px',
      letterSpacing: '0.03em',
    }}>
      // sources: {sources.join(' · ')}
    </p>
  )
}
```

---

### Step 12 — Individual Slides

Build each slide as a full-screen component. Each slide uses `SlideWrapper`, `motion.div` with `staggerContainer` + `fadeUp` variants, and the shared badge/card components.

---

#### Slide 1 — Hook (`Slide01_Hook.jsx`)

Layout: Centered, single dramatic number with animated counter.

```jsx
import SlideWrapper from '../components/SlideWrapper'
import AnimatedNumber from '../components/AnimatedNumber'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp, scaleUp } from '../variants'

export default function Slide01({ direction }) {
  return (
    <SlideWrapper direction={direction}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        style={{
          textAlign: 'center',
          maxWidth: '800px',
          padding: '0 40px',
        }}
      >
        {/* Eyebrow */}
        <motion.p variants={fadeUp} style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          color: '#e63946',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '32px',
        }}>
          Engineering Failures & Lessons Learned
        </motion.p>

        {/* Giant animated number */}
        <motion.div variants={scaleUp} style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(72px, 14vw, 160px)',
          lineHeight: 1,
          color: '#ffffff',
          marginBottom: '24px',
        }}>
          <AnimatedNumber target={147000000} duration={2500} />
        </motion.div>

        {/* Subtitle */}
        <motion.p variants={fadeUp} style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          color: '#555',
          letterSpacing: '0.08em',
          marginBottom: '48px',
        }}>
          Americans whose data was stolen — Equifax, 2017
        </motion.p>

        {/* Divider line */}
        <motion.div variants={fadeUp} style={{
          width: '40px', height: '1px',
          background: '#e63946',
          margin: '0 auto 32px',
        }} />

        {/* Hook text */}
        <motion.p variants={fadeUp} style={{
          fontSize: '18px',
          color: '#888',
          lineHeight: 1.8,
          maxWidth: '560px',
          margin: '0 auto',
        }}>
          One missing software update. One ignored warning.
          <br />
          <span style={{ color: '#fff' }}>147 million people paid the price.</span>
        </motion.p>

        {/* Keyboard hint */}
        <motion.p
          variants={fadeUp}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#2a2a2a',
            marginTop: '64px',
            letterSpacing: '0.08em',
          }}
        >
          press → to navigate
        </motion.p>
      </motion.div>
    </SlideWrapper>
  )
}
```

---

#### Slide 2 — What Are Vulnerabilities (`Slide02_WhatAreVulns.jsx`)

Layout: Left-aligned editorial, large heading + 4 horizontal concept cards.

```jsx
// Concept cards for: SQL Injection, XSS, IDOR, CORS/CSRF/Traversal
// Each card: monospace title (red), short one-line description (gray)
// Animate cards in sequence with staggerChildren

// Card data:
const concepts = [
  { code: 'SQLi', label: 'SQL Injection', desc: 'Malicious commands disguised as input' },
  { code: 'XSS', label: 'Cross-Site Scripting', desc: 'Injected scripts that run in your browser' },
  { code: 'IDOR', label: 'Insecure Direct Object Ref.', desc: 'Accessing data you were never meant to see' },
  { code: '...', label: 'CSRF · CORS · Traversal', desc: 'Identity forgery, permission bypass, file theft' },
]
```

Heading: `"The doors we forget to lock."` in DM Serif Display.

Sub-heading in JetBrains Mono: `// OWASP Top 10 — recurring failures, documented since 2003`

---

#### Slide 3 — SQL Injection / Equifax (`Slide03_SQLInjection.jsx`)

Layout: Two columns. Left: large case title + badges + bullet points. Right: Code block showing the attack.

Left column content:
- Eyebrow in red mono: `CASE 01 — SQL INJECTION`
- Heading: `"Equifax, 2017"` in DM Serif Display, large
- Badges row: `<VulnBadge label="SQL Injection" />` `<CompanyBadge label="Equifax" />` `<LossBadge label="$1.38 Billion" />`
- 4 bullet points (standard list with red dash markers)
- `<CaseCard>` pair: Root Cause | Lesson Learned
- `<SourceLine>` at bottom

Right column: Animated "code block" in dark box with JetBrains Mono. Show the concept visually:

```
// What the developer expected:
SELECT * FROM users WHERE name = 'Alice';

// What the attacker sent:
SELECT * FROM users WHERE name = '' OR '1'='1';
//                                   ^^^^^^^^^^
//                                   always true — returns ALL records

// The fix:
db.query("SELECT * FROM users WHERE name = ?", [input]);
//                                          ^
//                                    parameterized — input is data, never command
```

Animate each line in with a 0.08s stagger. Use `motion.div` with `opacity: 0 → 1` and `x: -8 → 0`.

---

#### Slide 4 — XSS / British Airways (`Slide04_XSS.jsx`)

Layout: Full-width, center-weighted editorial.

- Eyebrow: `CASE 02 — CROSS-SITE SCRIPTING`
- Heading: `"British Airways, 2018"` 
- Badges + loss badge
- Center: Animated "attack diagram" — three boxes in a row:
  1. `BA Website` (normal, white border)
  2. `Attacker injects 22 lines →` (red dashed arrow)
  3. `baways.com` (red border, hostile)
  
  Animate with Framer Motion `layoutId` or stagger left-to-right.
- Below: Two `<CaseCard>` side by side
- Source line

The three-box diagram uses `motion.div` with a delay sequence. The arrow between box 2 and 3 draws itself using SVG `pathLength` animation from 0 to 1.

---

#### Slide 5 — IDOR / Optus (`Slide05_IDOR.jsx`)

Layout: Split — left is editorial text, right is an animated "counter attack" visualization.

Right column visualization: Show a loop counting upward:

```
contactId: 0001  →  customer data  ✓
contactId: 0002  →  customer data  ✓
contactId: 0003  →  customer data  ✓
         ...
contactId: 9,800,000  →  customer data  ✓
```

Use `useEffect` + `useState` to animate a counter from 0 to 9,800,000 with `requestAnimationFrame`. Each row fades in and out. Display current ID in red mono. Conveys the mechanical simplicity of the attack.

Key line below: `"Not highly sophisticated. Not advanced skills. Just counting."` — source: ACMA court filing.

---

#### Slide 6 — CSRF · CORS · Directory Traversal (`Slide06_OtherVulns.jsx`)

Layout: Three equal-width cards, full width.

Each card has:
- Top: Monospace red tag (`CSRF`, `CORS`, `DIR TRAVERSAL`)
- Mid: One-sentence plain-English explanation
- Real case in muted text
- Bottom: One-line fix

Cards animate in with stagger: card 1 at 0s, card 2 at 0.15s, card 3 at 0.3s. Each card slides up from `y: 40` and fades in.

---

#### Slide 7 — The Pattern (`Slide07_Pattern.jsx`)

Layout: Dramatic, centered. Three rows with large decorative numbers (01, 02, 03).

```
01.  Never trust user input
     SQL Injection · XSS · Directory Traversal

02.  Always verify identity
     IDOR · CSRF · CORS

03.  Never stop maintaining
     Equifax · Optus · Fortinet
```

Each row animates in from the left. The number `01`, `02`, `03` is in DM Serif Display at ~80px, red, and appears before the text.

Bottom line: `"Security is not a feature. It is a foundation."` — bold, white, large.

---

#### Slide 8 — Lessons Learned (`Slide08_Lessons.jsx`)

Layout: Left-heavy with a 5-item checklist. Right side: a "terminal window" UI component.

Left: Five animated checklist items. Each item starts with the checkbox unchecked, then after a 0.4s delay per item, the checkbox animates to checked (draw a checkmark SVG using `pathLength: 0 → 1`).

```
☐ → ✓  Validate and sanitize all input
☐ → ✓  Apply principle of least privilege  
☐ → ✓  Patch immediately — don't wait
☐ → ✓  Test security, not just functionality
☐ → ✓  Make security a culture, not a checkbox
```

Right: Terminal window mockup (dark box, monospace, green cursor blink):

```
$ owasp-check --project ./myapp

[PASS]  Input validation .............. OK
[PASS]  Authentication headers ........ OK
[WARN]  Dependency audit .............. 3 outdated
[FAIL]  Rate limiting ................. MISSING
[FAIL]  CSP headers ................... NOT SET

Security score: 61/100
Run `owasp-check --fix` to apply patches.
```

Animate each terminal line with a 0.12s stagger. The `[FAIL]` lines appear in red, `[WARN]` in amber, `[PASS]` in green.

---

#### Slide 9 — Closing (`Slide09_Closing.jsx`)

Layout: Full-screen centered, cinematic. Mirror of Slide 1 but resolved.

```
147,000,000 people.
One missing update.

Every record is a person.
Every line of code is a decision.

Build things that work.
Build them for the people who trust you.
```

Text appears line by line, each fading in with 0.5s delay between lines. Last two lines are white and larger (DM Serif Display). 

Bottom: Three citation pills in a row (red border monospace):
`OWASP.org`  `CSO Online`  `ICO Penalty Notice 2020`

---

### Step 13 — Keyboard Shortcut HUD

Add a small floating hint in the bottom-right corner that fades out after 4 seconds:

```jsx
// Shows on first load, auto-hides after 4s
// ← → navigate · Spacebar advance · 1-9 jump to slide
```

---

### Step 14 — Final Polish Checklist

Before considering the build complete, verify:

- [ ] All 9 slides render without errors
- [ ] `AnimatePresence` with `mode="wait"` correctly waits for exit before entering next slide
- [ ] Keyboard navigation works: `←` `→` `Space`
- [ ] `AnimatedNumber` counts up on first render of Slide 1 and Slide 5
- [ ] SVG `pathLength` animation on the XSS attack arrow (Slide 4) draws correctly
- [ ] Checkmark SVG animation on Slide 8 plays sequentially
- [ ] Terminal lines on Slide 8 stagger in order
- [ ] Progress bar moves smoothly between slides
- [ ] Nav dots expand for current slide
- [ ] All fonts load (DM Serif Display, JetBrains Mono, Inter)
- [ ] Noise texture overlay is visible but subtle (opacity ~0.03–0.04)
- [ ] No horizontal scrollbar appears at any slide
- [ ] On slide transitions, no white flash or layout shift occurs
- [ ] `color: var(--red)` and `color: var(--cyan)` are consistent throughout

---

## Content Reference

### Slide 3 — Equifax bullet points
1. Attackers sent malicious commands disguised as normal website input
2. The database obeyed — nobody validated whether input was safe
3. 9,000+ database queries ran undetected for 76 days
4. 147.9 million Americans' Social Security numbers, addresses, birth dates stolen

Root cause: Unpatched Apache Struts CVE-2017-5638. Patch available for months — not applied.  
Lesson: Use parameterized queries. Never trust user input. Apply security patches immediately.  
Sources: CSO Online · Wikipedia "2017 Equifax data breach" · FTC settlement records

### Slide 4 — British Airways bullet points
1. Attackers injected 22 lines of malicious JavaScript into BA's payment page
2. Every customer who typed card details unknowingly sent a copy to hackers
3. 429,000+ customers' names, addresses, full card numbers and CVVs stolen
4. Active for 15 days — discovered only because a third party reported it

Root cause: No file integrity monitoring. Third-party JS loaded without validation. No CSP headers.  
Lesson: Implement Content Security Policy. Monitor JS files for unauthorized changes. Enable MFA.  
Sources: ICO Penalty Notice Oct 2020 · Wikipedia "British Airways data breach" · RiskIQ research

### Slide 5 — Optus bullet points
1. An API gateway was left open to the internet — no authentication required
2. Customer IDs were sequential integers: 1, 2, 3… attacker just counted
3. An automated script downloaded 9.8 million records — a third of Australia's population
4. Vulnerability introduced 2018, partially fixed 2021, exploited 2022

Root cause: API had no authentication. Sequential, guessable customer IDs. No rate-limiting or anomaly detection.  
Lesson: Authenticate every API endpoint. Use random UUIDs. Audit and decommission all dormant APIs.  
Sources: ACMA court filing 2024 · The Register · UpGuard · Wikipedia "2022 Optus data breach"

### Slide 6 — Mini case references
- **CSRF**: GitHub 2008 — forged cross-site requests could perform actions on a logged-in user's account without their knowledge. Fix: anti-CSRF tokens.
- **CORS**: Widely documented across HackerOne — APIs set `Access-Control-Allow-Origin: *` allowing any website to read private responses. Fix: allowlist only trusted origins.
- **Directory Traversal**: Fortinet CVE-2018-13379 — attackers read VPN credentials by traversing the server file system via URL. Listed by CISA as one of the most exploited CVEs of 2021. Fix: validate and sanitize all file path inputs.

### Slide 7 — Pattern rows
- Never trust user input → SQL Injection · XSS · Directory Traversal
- Always verify identity → IDOR · CSRF · CORS  
- Never stop maintaining → Equifax (unpatched) · Optus (forgotten API) · Fortinet (known CVE)

### Slide 8 — Checklist items
1. Validate and sanitize all input — assume all data is hostile
2. Apply principle of least privilege — only give access to what's strictly needed
3. Patch immediately — most breaches exploit known vulnerabilities with available fixes
4. Test for security, not just functionality — use OWASP ZAP, penetration tests, bug bounties
5. Make security a culture, not a checkbox — it starts with every engineer, every commit

### Closing lines (Slide 9)
> "Every record in a database is a person. A salary. A medical history. An identity. The gap between a secure system and a vulnerable one is often a single decision — made at three in the morning, under deadline, by someone who thought it probably didn't matter. It does."

---

## Notes for the Agent

- Do NOT use `create-react-app`. Use **Vite** (`npm create vite@latest . -- --template react`).
- Install dependencies: `npm install framer-motion`
- Google Fonts link goes in `index.html` `<head>`
- Keep all slide components self-contained — import only what they need
- Use `clamp()` for font sizes to ensure the presentation is legible at any viewport size
- The entire experience should work at 1280×720 and above (standard presentation resolution)
- Test with `npm run dev` and navigate with keyboard arrows before considering done

---

## Author Credit

Add a persistent, subtle author signature in the **bottom-left corner** of every slide — fixed position, always visible, never intrusive.

### Implementation

Add this component to `App.jsx`, outside the `AnimatePresence` block so it persists across all slide transitions:

```jsx
// src/components/AuthorCredit.jsx
import { motion } from 'framer-motion'

export default function AuthorCredit() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        bottom: '28px',
        left: '32px',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        pointerEvents: 'none',
      }}
    >
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px',
        color: '#2a2a2a',
        letterSpacing: '0.06em',
      }}>
        made by
      </span>
      <span style={{
        fontFamily: "'DM Serif Display', serif",
        fontSize: '13px',
        color: '#444',
        letterSpacing: '0.02em',
      }}>
        Salaheddine Chouiref
      </span>
      <span style={{
        fontSize: '11px',
        color: '#e63946',
        opacity: 0.7,
      }}>
        ♥
      </span>
    </motion.div>
  )
}
```

Place it in `App.jsx` like this:

```jsx
import AuthorCredit from './components/AuthorCredit'

// Inside the return:
return (
  <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
    <ProgressBar current={current} total={slides.length} />

    <AnimatePresence mode="wait" custom={direction}>
      <SlideComponent key={current} direction={direction} />
    </AnimatePresence>

    <SlideNav ... />

    {/* Author credit — persistent across all slides */}
    <AuthorCredit />
  </div>
)
```

### Design intent
- `"made by"` in JetBrains Mono, very muted (`#2a2a2a`) — almost invisible, respectful
- `"Salaheddine Chouiref"` in DM Serif Display — the same display font used for slide headings, giving it quiet elegance
- `♥` in the presentation's red (`#e63946`) — a single color accent that ties it to the design system
- Fades in with a 1.2s delay — after the first slide has already drawn attention, the credit appears softly
- `pointerEvents: none` — never interferes with navigation
