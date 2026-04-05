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
