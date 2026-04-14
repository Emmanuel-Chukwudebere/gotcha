"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { decode } from "@/lib/codec"
import { RunawayButton } from "./runaway-button"
import { ResultScreen } from "./result-screen"

export function GameClient() {
  const params = useSearchParams()
  const [phase, setPhase] = useState<"game" | "result">("game")
  const [attempts, setAttempts] = useState(0)
  const placeholderRef = useRef<HTMLDivElement>(null)
  const [wrongPos, setWrongPos] = useState<{ x: number; y: number } | null>(
    null
  )

  const data = params.get("d")
  const config = data ? decode(data) : null

  useEffect(() => {
    const measure = () => {
      if (placeholderRef.current) {
        const rect = placeholderRef.current.getBoundingClientRect()
        setWrongPos({ x: rect.left, y: rect.top })
      }
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  if (!config) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center gap-4 bg-zinc-950">
        <p className="text-zinc-500 text-lg">
          This link is invalid or expired.
        </p>
        <a
          href="/"
          className="text-zinc-400 underline underline-offset-4 hover:text-white transition-colors"
        >
          Create your own Gotcha
        </a>
      </div>
    )
  }

  if (phase === "result") {
    return <ResultScreen config={config} attempts={attempts} />
  }

  const isYesCorrect = config.ca === "yes"
  const correctLabel = isYesCorrect ? "Yes" : "No"
  const wrongLabel = isYesCorrect ? "No" : "Yes"

  return (
    <div className="fixed inset-0 overflow-hidden bg-zinc-950">
      {/* Question */}
      <motion.div
        className="absolute top-[16%] md:top-[20%] left-0 right-0 text-center px-6"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <p className="text-zinc-600 text-xs uppercase tracking-widest mb-4">
          Someone has a question for you
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-white leading-snug">
          {config.q}
        </h1>
      </motion.div>

      {/* Button row */}
      <motion.div
        className="absolute top-[45%] left-1/2 -translate-x-1/2 flex gap-5"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.3,
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
      >
        {isYesCorrect ? (
          <>
            <button
              onClick={() => setPhase("result")}
              className="w-[130px] h-[52px] rounded-full font-bold text-lg text-white bg-emerald-600 hover:bg-emerald-500 transition-colors active:scale-95"
            >
              {correctLabel}
            </button>
            <div ref={placeholderRef} className="w-[130px] h-[52px]" />
          </>
        ) : (
          <>
            <div ref={placeholderRef} className="w-[130px] h-[52px]" />
            <button
              onClick={() => setPhase("result")}
              className="w-[130px] h-[52px] rounded-full font-bold text-lg text-white bg-emerald-600 hover:bg-emerald-500 transition-colors active:scale-95"
            >
              {correctLabel}
            </button>
          </>
        )}
      </motion.div>

      {/* Runaway button */}
      {wrongPos && (
        <RunawayButton
          label={wrongLabel}
          initialPos={wrongPos}
          attempts={attempts}
          onAttempt={() => setAttempts((a) => a + 1)}
        />
      )}

      {/* Attempt counter */}
      {attempts > 0 && (
        <motion.div
          className="fixed bottom-6 left-0 right-0 text-center flex flex-col items-center gap-1.5 px-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-zinc-600 text-xs font-mono tracking-wider">
            ATTEMPTS: {attempts}
          </span>
          {attempts >= 5 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-zinc-500 text-xs"
            >
              (Psst... have you tried clicking the other button?)
            </motion.span>
          )}
        </motion.div>
      )}
    </div>
  )
}
