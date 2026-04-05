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
