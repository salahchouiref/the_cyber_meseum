# Engineering Failures & Lessons Learned

A cinematic, full-screen presentation website about engineering failures and security vulnerabilities. Built with React, Framer Motion, and Vite.

## Features

- **9 Full-Screen Slides** covering security vulnerabilities (SQL Injection, XSS, IDOR, CSRF, CORS, Directory Traversal)
- **Smooth Animations** powered by Framer Motion with staggered content reveals
- **Keyboard Navigation** - use arrow keys, spacebar, or number keys (1-9) to navigate
- **Dark Editorial Aesthetic** with cinematic typography (DM Serif Display, JetBrains Mono, Inter)
- **Animated Numbers** that count up on slide load
- **Progress Bar** showing presentation position
- **Bottom Navigation** with dot indicators and arrow buttons
- **Terminal-style Code Blocks** for technical examples
- **SVG Animations** for checkmarks and drawing effects

## Setup

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
cd english-presentation
npm install
```

### Development

```bash
npm run dev
```

The presentation will open at http://localhost:3000.

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## Navigation

- **Arrow Keys** (← → ↑ ↓) - Navigate between slides
- **Spacebar** - Advance to next slide
- **Number Keys** (1-9) - Jump to specific slide
- **Bottom Controls** - Click arrows or dots to navigate

## Slide Content

1. **Hook** - 147 million Equifax breach victims
2. **What Are Vulnerabilities** - OWASP Top 10 overview
3. **SQL Injection** - Equifax 2017 case study
4. **XSS** - British Airways 2018 case study
5. **IDOR** - Optus 2022 case study
6. **Other Vulnerabilities** - CSRF, CORS, Directory Traversal
7. **The Pattern** - Three core security principles
8. **Lessons Learned** - Actionable checklist with terminal output
9. **Closing** - Call to action for responsible engineering

## Colors

- **Red Accent** (#e63946) - Danger, threats, vulnerabilities
- **Cyan Accent** (#00b4d8) - Terminal, code, data
- **Background** (#0a0a0a) - Near-black with subtle noise texture
- **Text** (#ffffff primary, #888888 secondary)

## Fonts

- **Display/Headings** - DM Serif Display (Google Fonts)
- **Monospace/Code** - JetBrains Mono (Google Fonts)
- **Body Text** - Inter (Google Fonts)

## Project Structure

```
src/
├── components/
│   ├── SlideWrapper.jsx       # Slide container with transitions
│   ├── AnimatedNumber.jsx     # Counting animation component
│   ├── VulnBadge.jsx          # Red vulnerability badge
│   ├── CompanyBadge.jsx       # Cyan company badge
│   ├── LossBadge.jsx          # Red loss/impact badge
│   ├── ProgressBar.jsx        # Top progress indicator
│   ├── SlideNav.jsx           # Bottom navigation
│   ├── CaseCard.jsx           # Root cause / lesson card
│   └── SourceLine.jsx         # Citation footer
├── slides/
│   ├── Slide01_Hook.jsx
│   ├── Slide02_WhatAreVulns.jsx
│   ├── Slide03_SQLInjection.jsx
│   ├── Slide04_XSS.jsx
│   ├── Slide05_IDOR.jsx
│   ├── Slide06_OtherVulns.jsx
│   ├── Slide07_Pattern.jsx
│   ├── Slide08_Lessons.jsx
│   └── Slide09_Closing.jsx
├── App.jsx                    # Main app with slide router
├── main.jsx                   # React entry point
├── index.css                  # Global styles & variables
└── variants.js                # Framer Motion animation variants
```

## Technical Details

### Animation System

- **Slide Transitions** - Spring-based horizontal slide with customizable direction
- **Staggered Content** - Child elements fade up with 0.12s delays
- **Easing** - Custom cubic bezier for smooth, intentional motion
- **SVG Animations** - pathLength for drawing effects

### Noise Texture

Uses SVG `feTurbulence` filter at 3.5% opacity for subtle grainy background.

### Performance

- `AnimatePresence` with `mode="wait"` ensures exit animation completes before next slide enters
- Keyboard events use `useCallback` for stable references
- CSS variables for theme consistency
- Minimal re-renders with `motion.div` optimization

## License

MIT
