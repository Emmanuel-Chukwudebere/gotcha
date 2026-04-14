import type { GotchaConfig } from "./types"

export function encode(config: GotchaConfig): string {
  const payload = JSON.stringify([
    config.q,
    config.ca === "yes" ? 1 : 0,
    config.sg === "m" ? 1 : 0,
    config.tg === "m" ? 1 : 0,
    config.anim,
    config.msg,
  ])
  const b64 =
    typeof window !== "undefined"
      ? btoa(unescape(encodeURIComponent(payload)))
      : Buffer.from(payload).toString("base64")
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

export function decode(encoded: string): GotchaConfig | null {
  try {
    const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/")
    const json =
      typeof window !== "undefined"
        ? decodeURIComponent(escape(atob(b64)))
        : Buffer.from(b64, "base64").toString()
    const parsed = JSON.parse(json)
    
    if (Array.isArray(parsed)) {
      return {
        q: parsed[0],
        ca: parsed[1] ? "yes" : "no",
        sg: parsed[2] ? "m" : "f",
        tg: parsed[3] ? "m" : "f",
        anim: parsed[4],
        msg: parsed[5],
      }
    }
    
    return parsed
  } catch {
    return null
  }
}
