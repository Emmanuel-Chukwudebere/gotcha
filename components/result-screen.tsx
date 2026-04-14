"use client"

import { motion, type TargetAndTransition } from "framer-motion"
import type { GotchaConfig } from "@/lib/types"
import { ANIMATIONS } from "@/lib/types"
import { MaleCharacter, FemaleCharacter } from "./characters"

const ANIM_CONFIGS: Record<
  string,
  {
    sender: TargetAndTransition
    target: TargetAndTransition
    gap: number
  }
> = {
  poke: {
    sender: {
      x: [0, 45, 0],
      rotate: [0, 10, 0],
      transition: { repeat: Infinity, duration: 1.2, ease: "backOut" },
    },
    target: {
      x: [0, 25, 0],
      rotate: [0, 12, -4, 0],
      transition: {
        repeat: Infinity,
        duration: 1.2,
        ease: "easeInOut",
        delay: 0.15,
      },
    },
    gap: 30,
  },
  hug: {
    sender: {
      x: [0, 45, 45, 0],
      rotate: [0, 10, 10, 0],
      scaleY: [1, 0.95, 0.95, 1],
      transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
    },
    target: {
      x: [0, -45, -45, 0],
      rotate: [0, -10, -10, 0],
      scaleY: [1, 0.95, 0.95, 1],
      transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
    },
    gap: 100,
  },
  "hold-hands": {
    sender: {
      x: 25,
      y: [0, -15, 0, -15, 0],
      rotate: [0, -5, 5, -5, 0],
      transition: {
        x: { duration: 0.6, ease: "easeOut" },
        y: { repeat: Infinity, duration: 1.5, ease: "easeInOut" },
        rotate: { repeat: Infinity, duration: 1.5, ease: "easeInOut" },
      },
    },
    target: {
      x: -25,
      y: [0, -15, 0, -15, 0],
      rotate: [0, 5, -5, 5, 0],
      transition: {
        x: { duration: 0.6, ease: "easeOut" },
        y: { repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: 0.2 },
        rotate: { repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: 0.2 },
      },
    },
    gap: 100,
  },
  chase: {
    sender: {
      x: [-120, 150],
      y: [0, -15, 0, -15, 0],
      transition: { 
        x: { repeat: Infinity, duration: 1.5, ease: "linear" },
        y: { repeat: Infinity, duration: 0.3 }
      },
    },
    target: {
      x: [-40, 230],
      y: [0, -15, 0, -15, 0],
      transition: { 
        x: { repeat: Infinity, duration: 1.5, ease: "linear" },
        y: { repeat: Infinity, duration: 0.3 }
      },
    },
    gap: 0,
  },
  fling: {
    // Sender stays planted, leans into the throw
    sender: {
      rotate: [0, -8, 5, -8, 5, 0],
      x: [0, 5, -3, 5, -3, 0],
      transition: { repeat: Infinity, duration: 1.6, ease: "easeInOut" },
    },
    // Target orbits around the sender in an oval — the "being flung" path
    target: {
      x: [0, -70, -10, 80, 0],
      y: [0, -60, -100, -50, 0],
      rotate: [0, -120, -240, -320, -360],
      transition: { repeat: Infinity, duration: 1.6, ease: [0.4, 0, 0.6, 1] },
    },
    gap: 20,
  },
  headpat: {
    sender: {
      x: [0, 15, 15, 0],
      y: [0, -20, -20, 0],
      rotate: [0, 15, 15, 0],
      transition: { repeat: Infinity, duration: 2, ease: "easeInOut" },
    },
    target: {
      scaleY: [1, 0.82, 0.82, 1],
      y: [0, 14, 14, 0],
      transition: {
        repeat: Infinity,
        duration: 2,
        ease: "easeInOut",
        delay: 0.15,
      },
    },
    gap: 40,
  },
}

interface Props {
  config: GotchaConfig
  attempts: number
}

export function ResultScreen({ config, attempts }: Props) {
  const animId = ANIMATIONS[config.anim]?.id ?? "poke"
  const animConfig = ANIM_CONFIGS[animId] ?? ANIM_CONFIGS.poke

  const SenderChar = config.sg === "m" ? MaleCharacter : FemaleCharacter
  const TargetChar = config.tg === "m" ? MaleCharacter : FemaleCharacter

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-zinc-950 px-6 overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Subtle floating dots */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 4 + Math.random() * 4,
            height: 4 + Math.random() * 4,
            background: ["#71717a", "#a1a1aa", "#52525b", "#3f3f46"][i % 4],
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            y: [0, -20 - Math.random() * 20],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: Infinity,
            repeatDelay: Math.random() * 3,
          }}
        />
      ))}

      {/* Sender's custom message */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-center mb-2 tracking-tight"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {config.msg}
      </motion.h1>

      {/* Attempt counter */}
      <motion.p
        className="text-zinc-500 text-sm mb-10"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {attempts === 0
          ? "First try? No way..."
          : attempts === 1
            ? "Only took 1 attempt!"
            : `It took you ${attempts} attempts`}
      </motion.p>

      {/* Character animation scene */}
      <motion.div
        className="relative flex items-end justify-center mb-10"
        style={{ gap: animConfig.gap, minHeight: 200 }}
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <motion.div
          animate={animConfig.sender}
          style={{ originX: 0.5, originY: 1 }}
        >
          <SenderChar />
        </motion.div>
        <motion.div
          animate={animConfig.target}
          style={{ originX: 0.5, originY: 1 }}
        >
          <TargetChar />
        </motion.div>
      </motion.div>

      {/* Animation label */}
      <motion.p
        className="text-lg text-zinc-400 mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {ANIMATIONS[config.anim]?.emoji}{" "}
        {ANIMATIONS[config.anim]?.label}
      </motion.p>

      {/* CTA */}
      <motion.a
        href="/"
        className="px-8 py-3.5 rounded-lg bg-white text-zinc-950 font-semibold text-base
                   transition-colors hover:bg-zinc-200 active:bg-zinc-300"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Create yours
      </motion.a>
    </motion.div>
  )
}
