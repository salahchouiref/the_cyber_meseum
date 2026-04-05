import SlideWrapper from '../components/SlideWrapper'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../variants'
import { useState, useEffect } from 'react'

const checklist = [
  'Validate and sanitize all input',
  'Apply principle of least privilege',
  'Patch immediately — don\'t wait',
  'Test security, not just functionality',
  'Make security a culture, not a checkbox',
]

const terminalOutput = [
  { line: '$ owasp-check --project ./myapp', type: 'command' },
  { line: '', type: 'empty' },
  { line: '[PASS]  Input validation .............. OK', type: 'pass' },
  { line: '[PASS]  Authentication headers ........ OK', type: 'pass' },
  { line: '[WARN]  Dependency audit .............. 3 outdated', type: 'warn' },
  { line: '[FAIL]  Rate limiting ................. MISSING', type: 'fail' },
  { line: '[FAIL]  CSP headers ................... NOT SET', type: 'fail' },
  { line: '', type: 'empty' },
  { line: 'Security score: 61/100', type: 'muted' },
  { line: 'Run `owasp-check --fix` to apply patches.', type: 'muted' },
]

export default function Slide08({ direction }) {
  const [checkedItems, setCheckedItems] = useState(Array(checklist.length).fill(false))

  useEffect(() => {
    const timers = checklist.map((_, idx) => 
      setTimeout(() => {
        setCheckedItems(prev => {
          const newState = [...prev]
          newState[idx] = true
          return newState
        })
      }, 400 + idx * 200)
    )

    return () => timers.forEach(timer => clearTimeout(timer))
  }, [])

  return (
    <SlideWrapper direction={direction}>
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          padding: '60px',
          alignItems: 'center',
        }}
      >
        {/* Left column: checklist */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.h2 variants={fadeUp} style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(36px, 5vw, 48px)',
            marginBottom: '40px',
            color: '#fff',
          }}>
            Lessons Learned
          </motion.h2>

          {checklist.map((item, i) => (
            <motion.div key={i} variants={fadeUp} style={{
              display: 'flex',
              gap: '16px',
              marginBottom: '20px',
              alignItems: 'flex-start',
            }}>
              {/* Checkbox with checkmark */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.15 }}
                style={{
                  width: '20px',
                  height: '20px',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '2px',
                  background: checkedItems[i] ? '#e63946' : 'transparent',
                  borderColor: checkedItems[i] ? '#e63946' : 'rgba(255,255,255,0.3)',
                }}
              >
                {checkedItems[i] && (
                  <motion.svg
                    width="12"
                    height="10"
                    viewBox="0 0 12 10"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35 + i * 0.15 }}
                  >
                    <motion.path
                      d="M1 5l3 3 7-7"
                      stroke="#fff"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.35 + i * 0.15, duration: 0.4 }}
                    />
                  </motion.svg>
                )}
              </motion.div>

              {/* Text */}
              <p style={{
                fontSize: '15px',
                color: '#ccc',
                lineHeight: 1.5,
              }}>
                {item}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Right column: terminal */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          style={{
            background: '#000',
            border: '1px solid rgba(0,255,0,0.2)',
            borderRadius: '8px',
            padding: '20px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            lineHeight: 1.8,
            overflow: 'auto',
            maxHeight: '400px',
          }}
        >
          {terminalOutput.map((item, i) => {
            let color = '#00b4d8'
            if (item.type === 'pass') color = '#00b4d8'
            if (item.type === 'warn') color = '#ffb703'
            if (item.type === 'fail') color = '#e63946'
            if (item.type === 'muted') color = '#555'
            if (item.type === 'command') color = '#fff'
            if (item.type === 'empty') return <div key={i}>&nbsp;</div>

            return (
              <motion.div
                key={i}
                variants={fadeUp}
                style={{ color }}
              >
                {item.line}
              </motion.div>
            )
          })}

          {/* Blinking cursor */}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            style={{
              color: '#00b4d8',
              fontWeight: 'bold',
            }}
          >
            █
          </motion.span>
        </motion.div>
      </motion.div>
    </SlideWrapper>
  )
}
