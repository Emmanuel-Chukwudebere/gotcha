"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ANIMATIONS } from "@/lib/types"
import { encode } from "@/lib/codec"
import type { GotchaConfig } from "@/lib/types"

export default function Home() {
  const [question, setQuestion] = useState("")
  const [correctAnswer, setCorrectAnswer] = useState<"yes" | "no">("yes")
  const [senderGender, setSenderGender] = useState<"m" | "f">("m")
  const [targetGender, setTargetGender] = useState<"m" | "f">("f")
  const [animation, setAnimation] = useState(0)
  const [message, setMessage] = useState("")
  const [link, setLink] = useState("")
  const [copied, setCopied] = useState(false)

  const generateLink = () => {
    if (!question.trim()) return
    const config: GotchaConfig = {
      q: question.trim(),
      ca: correctAnswer,
      sg: senderGender,
      tg: targetGender,
      anim: animation,
      msg: message.trim() || "Gotcha!",
    }
    const encoded = encode(config)
    setLink(`${window.location.origin}/play?d=${encoded}`)
    setCopied(false)
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const input = document.querySelector<HTMLInputElement>("#link-input")
      input?.select()
    }
  }

  return (
    <main className="min-h-dvh flex flex-col items-center px-4 py-10 md:py-16">
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-1 text-center tracking-tight"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        Gotcha!
      </motion.h1>
      <motion.p
        className="text-zinc-500 mb-10 text-center text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        Create a question they can&apos;t say no to
      </motion.p>

      <motion.div
        className="w-full max-w-md space-y-7"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        {/* ── Question ── */}
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
            Your question
          </label>
          <input
            type="text"
            placeholder="Will you go out with me?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={120}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-base
                       placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600
                       transition-colors"
          />
        </div>

        {/* ── Correct answer ── */}
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
            Which answer should they pick?
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setCorrectAnswer("yes")}
              className={`flex-1 py-2.5 rounded-lg font-semibold transition-colors ${
                correctAnswer === "yes"
                  ? "bg-emerald-600 text-white"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-500"
              }`}
            >
              Yes
            </button>
            <button
              onClick={() => setCorrectAnswer("no")}
              className={`flex-1 py-2.5 rounded-lg font-semibold transition-colors ${
                correctAnswer === "no"
                  ? "bg-red-600 text-white"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-500"
              }`}
            >
              No
            </button>
          </div>
          <p className="text-[11px] text-zinc-600 mt-1.5">
            The other option will run away from their cursor
          </p>
        </div>

        {/* ── Genders ── */}
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
              You are
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setSenderGender("m")}
                className={`flex-1 py-2.5 rounded-lg text-lg transition-colors ${
                  senderGender === "m"
                    ? "bg-zinc-700 ring-1 ring-zinc-500"
                    : "bg-zinc-900 border border-zinc-800"
                }`}
              >
                {"\uD83D\uDC71\u200D\u2642\uFE0F"}
              </button>
              <button
                onClick={() => setSenderGender("f")}
                className={`flex-1 py-2.5 rounded-lg text-lg transition-colors ${
                  senderGender === "f"
                    ? "bg-zinc-700 ring-1 ring-zinc-500"
                    : "bg-zinc-900 border border-zinc-800"
                }`}
              >
                {"\uD83D\uDC71\u200D\u2640\uFE0F"}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
              They are
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setTargetGender("m")}
                className={`flex-1 py-2.5 rounded-lg text-lg transition-colors ${
                  targetGender === "m"
                    ? "bg-zinc-700 ring-1 ring-zinc-500"
                    : "bg-zinc-900 border border-zinc-800"
                }`}
              >
                {"\uD83D\uDC71\u200D\u2642\uFE0F"}
              </button>
              <button
                onClick={() => setTargetGender("f")}
                className={`flex-1 py-2.5 rounded-lg text-lg transition-colors ${
                  targetGender === "f"
                    ? "bg-zinc-700 ring-1 ring-zinc-500"
                    : "bg-zinc-900 border border-zinc-800"
                }`}
              >
                {"\uD83D\uDC71\u200D\u2640\uFE0F"}
              </button>
            </div>
          </div>
        </div>

        {/* ── Animation picker ── */}
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
            What happens when they say yes?
          </label>
          <div className="grid grid-cols-3 gap-2">
            {ANIMATIONS.map((anim, i) => (
              <button
                key={anim.id}
                onClick={() => setAnimation(i)}
                className={`py-2.5 rounded-lg text-center transition-colors ${
                  animation === i
                    ? "bg-zinc-700 ring-1 ring-zinc-500 text-white"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-500"
                }`}
              >
                <span className="text-xl block">{anim.emoji}</span>
                <span className="text-[11px] mt-0.5 block">{anim.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Result message ── */}
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
            Message they&apos;ll see after
          </label>
          <input
            type="text"
            placeholder="Gotcha! You're mine now"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={80}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-base
                       placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600
                       transition-colors"
          />
        </div>

        {/* ── Generate ── */}
        <button
          onClick={generateLink}
          disabled={!question.trim()}
          className="w-full py-3.5 rounded-lg bg-white text-zinc-950 font-semibold text-base
                     disabled:opacity-30 disabled:cursor-not-allowed
                     transition-colors hover:bg-zinc-200 active:bg-zinc-300"
        >
          Generate Link
        </button>

        {/* ── Link display ── */}
        <AnimatePresence>
          {link && (
            <motion.div
              className="bg-zinc-900 border border-zinc-800 rounded-lg p-4"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              <p className="text-[11px] text-zinc-500 mb-2 uppercase tracking-wider">
                Share this link with them
              </p>
              <div className="flex gap-2">
                <input
                  id="link-input"
                  readOnly
                  value={link}
                  className="flex-1 bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2
                             text-sm text-zinc-400 min-w-0"
                />
                <button
                  onClick={copyLink}
                  className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-md text-sm font-medium text-white
                             shrink-0 transition-colors active:scale-95"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </main>
  )
}
