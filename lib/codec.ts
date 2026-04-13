import type { GotchaConfig } from "./types"

export function encode(config: GotchaConfig): string {
  const json = JSON.stringify(config)
  const b64 =
    typeof window !== "undefined"
      ? btoa(unescape(encodeURIComponent(json)))
      : Buffer.from(json).toString("base64")
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

export function decode(encoded: string): GotchaConfig | null {
  try {
    const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/")
    const json =
      typeof window !== "undefined"
        ? decodeURIComponent(escape(atob(b64)))
        : Buffer.from(b64, "base64").toString()
    return JSON.parse(json)
  } catch {
    return null
  }
}
