import crypto from "node:crypto"
import { cookies } from "next/headers"

export const ADMIN_COOKIE_NAME = "sundicode_admin_session"
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7 // 7 days

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "sundicode-admin"
}

export function isUsingDefaultAdminPassword(): boolean {
  return !process.env.ADMIN_PASSWORD
}

function getSigningSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    `sundicode-local-secret-${getAdminPassword()}`
  )
}

function signPayload(payloadBase64: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(payloadBase64)
    .digest("base64url")
}

export function createSessionToken(): string {
  const payload = {
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  }
  const payloadBase64 = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  )
  const signature = signPayload(payloadBase64)
  return `${payloadBase64}.${signature}`
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false
  const parts = token.split(".")
  if (parts.length !== 2) return false
  const [payloadBase64, signature] = parts
  if (!payloadBase64 || !signature) return false

  const expectedSignature = signPayload(payloadBase64)
  const sigBuf = Buffer.from(signature, "utf8")
  const expBuf = Buffer.from(expectedSignature, "utf8")

  if (sigBuf.length !== expBuf.length) return false
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false

  try {
    const decoded = JSON.parse(
      Buffer.from(payloadBase64, "base64url").toString("utf8")
    ) as { role?: string; exp?: number }

    if (decoded.role !== "admin") return false
    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return false
    }
    return true
  } catch {
    return false
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value
  return verifySessionToken(token)
}
