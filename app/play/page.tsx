import type { Metadata } from "next"
import { Suspense } from "react"
import { GameClient } from "@/components/game-client"

export const metadata: Metadata = {
  title: "Someone has a question for you!",
  description: "Answer their question to find out what happens!",
}

export default function PlayPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-[#0a0a1a]">
          <p className="text-gray-400 animate-pulse">Loading...</p>
        </div>
      }
    >
      <GameClient />
    </Suspense>
  )
}
