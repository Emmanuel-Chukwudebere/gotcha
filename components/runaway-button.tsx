"use client"

import { motion } from "framer-motion"
import { useState, useEffect, useRef, useCallback } from "react"
import { TAUNTS } from "@/lib/types"

interface Props {
  label: string
  initialPos: { x: number; y: number }
  attempts: number
  onAttempt: () => void
}

export function RunawayButton({ label, initialPos, attempts, onAttempt }: Props) {
  const [pos, setPos] = useState(initialPos)
  const posRef = useRef(initialPos)
  const [taunt, setTaunt] = useState("")
  const tauntTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const BTN_W = 130
  const BTN_H = 52

  useEffect(() => {
    posRef.current = pos
  }, [pos])

  const runAway = useCallback(
    (fromX: number, fromY: number) => {
      const cur = posRef.current
      const cx = cur.x + BTN_W / 2
      const cy = cur.y + BTN_H / 2

      let dx = cx - fromX
      let dy = cy - fromY
      const dist = Math.sqrt(dx * dx + dy * dy) || 1
      dx /= dist
      dy /= dist

      // Escape distance + random jitter so it's not predictable
      const escape = 130 + Math.random() * 100
      let nx = cur.x + dx * escape + (Math.random() - 0.5) * 90
      let ny = cur.y + dy * escape + (Math.random() - 0.5) * 90

      // Clamp to viewport
      const maxX = window.innerWidth - BTN_W - 16
      const maxY = window.innerHeight - BTN_H - 16
      nx = Math.max(16, Math.min(maxX, nx))
      ny = Math.max(16, Math.min(maxY, ny))

      // If stuck in corner, teleport to opposite side
      const curCx = nx + BTN_W / 2
      const curCy = ny + BTN_H / 2
      const distAfter = Math.sqrt((fromX - curCx) ** 2 + (fromY - curCy) ** 2)
      if (distAfter < 100) {
        nx = Math.random() * (maxX - 32) + 16
        ny = Math.random() * (maxY - 32) + 16
      }

      setPos({ x: nx, y: ny })

      // Show taunt
      const t = TAUNTS[Math.floor(Math.random() * TAUNTS.length)]
      setTaunt(t)
      clearTimeout(tauntTimer.current)
      tauntTimer.current = setTimeout(() => setTaunt(""), 500)

      onAttempt()
    },
    [onAttempt]
  )

  // Desktop: cursor proximity detection
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cur = posRef.current
      const cx = cur.x + BTN_W / 2
      const cy = cur.y + BTN_H / 2
      const d = Math.sqrt((e.clientX - cx) ** 2 + (e.clientY - cy) ** 2)

      // Trigger zone — gets slightly larger with more attempts
      const threshold = Math.min(160, 110 + attempts * 2)
      if (d < threshold) {
        runAway(e.clientX, e.clientY)
      }
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [runAway, attempts])

  // Mobile: also detect taps near the button on the whole viewport
  useEffect(() => {
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0]
      if (!t) return
      const cur = posRef.current
      const cx = cur.x + BTN_W / 2
      const cy = cur.y + BTN_H / 2
      const d = Math.sqrt((t.clientX - cx) ** 2 + (t.clientY - cy) ** 2)

      // If tapping near the button (within ~80px), make it run
      if (d < BTN_W / 2 + 60) {
        e.preventDefault()
        runAway(t.clientX, t.clientY)
      }
    }

    window.addEventListener("touchstart", onTouch, { passive: false })
    return () => window.removeEventListener("touchstart", onTouch)
  }, [runAway])

  return (
    <motion.button
      className="fixed z-50 flex items-center justify-center rounded-full bg-red-600 text-white font-bold text-lg select-none"
      style={{ width: BTN_W, height: BTN_H }}
      animate={{ left: pos.x, top: pos.y }}
      transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.8 }}
    >
      {taunt || label}
    </motion.button>
  )
}
