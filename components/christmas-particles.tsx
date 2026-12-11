'use client'

import { useSyncExternalStore, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Snowflake } from 'lucide-react'
import styles from './christmas-particles.module.css'

const motionQuery = '(prefers-reduced-motion: reduce)'
const serverSnapshot = () => false

function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery)
  media.addEventListener('change', callback)
  window.addEventListener('pageshow', callback)
  let midnightTimer: number
  const checkNextDay = () => {
    const now = new Date()
    const midnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
    midnightTimer = window.setTimeout(() => { callback(); checkNextDay() }, Math.max(1000, midnight - Date.now()))
  }
  checkNextDay()
  return () => {
    media.removeEventListener('change', callback)
    window.removeEventListener('pageshow', callback)
    window.clearTimeout(midnightTimer)
  }
}

function readEligibility() {
  const now = new Date()
  const christmasPeriod = now.getUTCMonth() === 11 || (now.getUTCMonth() === 0 && now.getUTCDate() <= 6)
  return christmasPeriod && !window.matchMedia(motionQuery).matches
}

function subscribeVisibility(callback: () => void) {
  document.addEventListener('visibilitychange', callback)
  return () => document.removeEventListener('visibilitychange', callback)
}

const readVisibility = () => !document.hidden

// Deterministic positions keep the field balanced without hydration randomness.
const particles = Array.from({ length: 40 }, (_, index) => ({
  left: ((index * 37.7 + 9) % 100).toFixed(2) + '%',
  size: index % 4 === 0 ? 9 + index % 5 : 2 + index % 3,
  duration: 18 + index % 13,
  delay: -(index * 3.71 + 4),
  drift: ((index * 19) % 110) - 55,
  opacity: 0.3 + (index % 5) * 0.09,
  gold: index % 4 === 1,
  flake: index % 4 === 0,
}))

export function ChristmasParticles({ suspended = false }: { suspended?: boolean }) {
  const eligible = useSyncExternalStore(subscribeMotion, readEligibility, serverSnapshot)
  const visible = useSyncExternalStore(subscribeVisibility, readVisibility, serverSnapshot)

  if (!eligible) return null

  return (
    createPortal(<div className={styles.field} data-active={!suspended} data-running={visible && !suspended} aria-hidden="true">
        {particles.map((particle, index) => (
          <span key={index} className={styles.particle} data-flake={particle.flake} style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            color: particle.gold ? '#F5B800' : '#FFFFFF',
            '--duration': `${particle.duration}s`,
            '--delay': `${particle.delay}s`,
            '--drift': `${particle.drift}px`,
            '--opacity': particle.opacity,
          } as CSSProperties}>
            {particle.flake && <Snowflake size={particle.size} strokeWidth={1.2} />}
          </span>
        ))}
      </div>, document.body)
  )
}
