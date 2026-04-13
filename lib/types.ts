export interface GotchaConfig {
  q: string // question
  ca: "yes" | "no" // correct answer (the one they should pick)
  sg: "m" | "f" // sender gender
  tg: "m" | "f" // target gender
  anim: number // animation index
  msg: string // message shown on the result screen
}

export const ANIMATIONS = [
  { id: "poke", label: "Poking", emoji: "\uD83D\uDC49" },
  { id: "hug", label: "Hugging", emoji: "\uD83E\uDD17" },
  { id: "hold-hands", label: "Holding Hands", emoji: "\uD83E\uDD1D" },
  { id: "chase", label: "Chasing", emoji: "\uD83C\uDFC3" },
  { id: "fling", label: "Flinging", emoji: "\uD83C\uDF00" },
  { id: "headpat", label: "Head Pat", emoji: "\u270B" },
] as const

export const TAUNTS = [
  "Nope!",
  "Too slow!",
  "Try again \uD83D\uDE1C",
  "Haha!",
  "Can't catch me!",
  "Nice try!",
  "Almost!",
  "You sure?",
  "Not today!",
  "So close!",
  "Missed!",
  "Nuh uh!",
]
