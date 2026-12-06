"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react"
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion"
import { galleryDistance, galleryIndex, galleryStartIndex, galleryTeam, nearestGalleryPosition, pointerVelocity } from "@/lib/team-gallery"
import styles from "./hero-section.module.css"

const count = galleryTeam.length

function Portrait({ index, position }: { index: number; position: MotionValue<number> }) {
  const member = galleryTeam[index]
  const transform = useTransform(position, value => {
    const distance = galleryDistance(index, value, count)
    const curve = Math.min(Math.abs(distance), 5)
    return `translate3d(calc(${distance} * var(--portrait-step)), calc(-50% - ${curve * 5}px), ${curve * 20}px) rotateY(${-distance * 8}deg) scale(${1 + curve * 0.035})`
  })

  return (
    <motion.li className={styles.portrait} style={{ transform }}>
      <figure>
        <Image
          src={`/images/team/portraits-dark/${member.image}.webp`}
          alt={member.name}
          fill
          sizes="(max-width: 900px) 160px, 240px"
          loading={Math.abs(index - galleryStartIndex) <= 3 ? "eager" : "lazy"}
          style={{ objectFit: "cover", objectPosition: member.position, transform: `scale(${"scale" in member ? member.scale : 1})`, transformOrigin: member.position }}
          draggable={false}
        />
        <figcaption className={styles.caption}>
          <span className={styles.memberName}>{member.name}</span>
          <span className={styles.memberRole}>{member.role}</span>
        </figcaption>
      </figure>
    </motion.li>
  )
}

export function TeamGallery() {
  const reducedMotion = useReducedMotion()
  const position = useMotionValue(galleryStartIndex)
  const smoothPosition = useSpring(position, { stiffness: 115, damping: 28, mass: 0.8 })
  const displayedPosition = reducedMotion ? position : smoothPosition
  const [selected, setSelected] = useState(galleryStartIndex)
  const selectedMember = galleryTeam[selected]
  const selectedRef = useRef(galleryStartIndex)
  const velocity = useRef(0)
  const frame = useRef<number | null>(null)
  const previousTime = useRef<number | null>(null)
  const drag = useRef<{ pointerId: number; x: number; position: number; step: number } | null>(null)

  useMotionValueEvent(displayedPosition, "change", value => {
    const index = galleryIndex(value, count)
    if (selectedRef.current !== index) {
      selectedRef.current = index
      setSelected(index)
    }
  })

  function stopMotion() {
    velocity.current = 0
    previousTime.current = null
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = null
  }

  function tick(time: number) {
    if (previousTime.current !== null) {
      const delta = Math.min(time - previousTime.current, 40) / 1000
      position.set(position.get() + velocity.current * delta)
    }
    previousTime.current = time
    frame.current = requestAnimationFrame(tick)
  }

  useEffect(() => {
    // Leaving a hidden tab must not leave an active mouse animation behind.
    const pause = () => {
      velocity.current = 0
      previousTime.current = null
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      frame.current = null
    }
    document.addEventListener("visibilitychange", pause)
    window.addEventListener("blur", pause)
    return () => {
      pause()
      document.removeEventListener("visibilitychange", pause)
      window.removeEventListener("blur", pause)
    }
  }, [reducedMotion])

  function moveBy(amount: number) {
    stopMotion()
    position.set(Math.round(position.get()) + amount)
  }

  function moveToIndex(index: number) {
    stopMotion()
    const current = position.get()
    position.set(nearestGalleryPosition(current, index, count))
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return
    event.preventDefault()
    stopMotion()
    if (event.key === "Home") moveToIndex(galleryStartIndex)
    else if (event.key === "End") moveToIndex(count - 1)
    else moveBy(event.key === "ArrowRight" ? 1 : -1)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId === event.pointerId) {
      position.set(drag.current.position - (event.clientX - drag.current.x) / drag.current.step)
      return
    }
    if (event.pointerType !== "mouse" || reducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    velocity.current = pointerVelocity(((event.clientX - rect.left) / rect.width) * 2 - 1)
    if (velocity.current === 0) stopMotion()
    else if (frame.current === null) frame.current = requestAnimationFrame(tick)
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") return
    stopMotion()
    const portrait = event.currentTarget.querySelector("li")
    const step = portrait ? portrait.offsetWidth + 14 : 160
    drag.current = { pointerId: event.pointerId, x: event.clientX, position: position.get(), step }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return
    drag.current = null
    position.set(Math.round(position.get()))
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return (
    <div className={styles.gallery}>
      <div
        className={styles.stage}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Equipa ABIPTOM"
        aria-describedby="team-gallery-instructions"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={() => { drag.current = null }}
        onPointerLeave={stopMotion}
      >
        <ul className={styles.portraits} aria-label={`Os ${count} membros da equipa`}>
          {galleryTeam.map((member, index) => <Portrait key={member.image} index={index} position={displayedPosition} />)}
        </ul>
      </div>

      <div className={styles.selectedMember} aria-live="polite" aria-atomic="true" data-selected-member>
        <p className={styles.selectedName}>{selectedMember.name}</p>
        <p className={styles.selectedRole}>{"fullRole" in selectedMember ? selectedMember.fullRole : selectedMember.role}</p>
      </div>
      <div className={styles.galleryFooter}>
        <p id="team-gallery-instructions" className={styles.instructions}>
          <span className={styles.mouseHint}>Move o rato ou usa as setas para conhecer a equipa</span>
          <span className={styles.touchHint}>Desliza para conhecer a equipa</span>
        </p>
        <div className={styles.galleryControls}>
          <button type="button" onClick={() => moveBy(-1)} aria-label="Mostrar pessoa anterior"><ArrowLeft size={17} /></button>
          <button type="button" className={styles.reset} onClick={() => moveToIndex(galleryStartIndex)} aria-label="Voltar ao Atchutchi no centro"><RotateCcw size={14} /> Ao centro</button>
          <button type="button" onClick={() => moveBy(1)} aria-label="Mostrar pessoa seguinte"><ArrowRight size={17} /></button>
        </div>
      </div>
    </div>
  )
}
