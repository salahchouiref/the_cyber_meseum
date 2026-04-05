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
          maxWidth: '900px',
          padding: '0 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
        }}
      >
        {/* ISGA Logo and Presenter Info */}
        <motion.div variants={fadeUp} style={{
          marginBottom: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}>
          <img
            src="/ISGA_Logo.png"
            alt="ISGA Logo"
            style={{
              height: '60px',
              objectFit: 'contain',
            }}
          />
          <p style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: '#888',
            letterSpacing: '0.1em',
            margin: 0,
          }}>
            PRESENTED BY
          </p>
          <p style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(20px, 3vw, 28px)',
            color: '#e63946',
            margin: 0,
            fontWeight: 400,
          }}>
            Salaheddine Chouiref
          </p>
        </motion.div>

        {/* Eyebrow */}
        <motion.p variants={fadeUp} style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 'clamp(11px, 1.5vw, 14px)',
          color: '#e63946',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '36px',
        }}>
          Engineering Failures & Lessons Learned
        </motion.p>

        {/* Giant animated number */}
        <motion.div variants={scaleUp} style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(84px, 16vw, 180px)',
          lineHeight: 1,
          color: '#ffffff',
          marginBottom: '28px',
        }}>
          <AnimatedNumber target={147000000} duration={2500} />
        </motion.div>

        {/* Subtitle */}
        <motion.p variants={fadeUp} style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 'clamp(13px, 1.8vw, 18px)',
          color: '#555',
          letterSpacing: '0.08em',
          marginBottom: '52px',
        }}>
          Americans whose data was stolen — Equifax, 2017
        </motion.p>

        {/* Divider line */}
        <motion.div variants={fadeUp} style={{
          width: '50px', height: '2px',
          background: '#e63946',
          margin: '0 auto 40px',
        }} />

        {/* Hook text */}
        <motion.p variants={fadeUp} style={{
          fontSize: 'clamp(18px, 2.2vw, 24px)',
          color: '#888',
          lineHeight: 1.8,
          maxWidth: '620px',
          margin: '0 auto',
        }}>
          One missing software update. One ignored warning.
          <br />
          <span style={{ color: '#fff', fontSize: 'clamp(19px, 2.4vw, 28px)' }}>147 million people paid the price.</span>
        </motion.p>

        {/* Keyboard hint */}
        <motion.p
          variants={fadeUp}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 'clamp(10px, 1.2vw, 12px)',
            color: '#2a2a2a',
            marginTop: '72px',
            letterSpacing: '0.08em',
          }}
        >
          press → to navigate
        </motion.p>
      </motion.div>
    </SlideWrapper>
  )
}
