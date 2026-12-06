import crypto from "node:crypto"
import fs from "node:fs/promises"
import path from "node:path"
import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/api-helpers"
import {
  isCloudinaryConfigured,
  uploadBufferToCloudinary,
} from "@/lib/cloudinary"

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
}

const MAX_BYTES = 8 * 1024 * 1024

export async function POST(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const formData = await request.formData()
    const file = formData.get("file")
    const folder = (formData.get("folder") as string | null) || "sundicode-portfolio"

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select an image file to upload." },
        { status: 400 }
      )
    }

    const ext = ALLOWED_TYPES[file.type]
    if (!ext) {
      return NextResponse.json(
        { error: "Unsupported image format. Use PNG, JPG, WebP, GIF, or AVIF." },
        { status: 400 }
      )
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be 8MB or smaller." },
        { status: 400 }
      )
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    if (isCloudinaryConfigured()) {
      const uploaded = await uploadBufferToCloudinary(buffer, folder)
      return NextResponse.json(uploaded)
    }

    // Local fallback when Cloudinary env vars are not configured yet
    const uploadsDir = path.join(process.cwd(), "public", "uploads")
    await fs.mkdir(uploadsDir, { recursive: true })
    const filename = `${crypto.randomUUID()}.${ext}`
    await fs.writeFile(path.join(uploadsDir, filename), buffer)

    return NextResponse.json({
      url: `/uploads/${filename}`,
      storage: "local",
    })
  } catch (err) {
    console.error("Upload failed:", err)
    return NextResponse.json(
      { error: "Image upload failed. Check Cloudinary credentials or file size." },
      { status: 500 }
    )
  }
}
