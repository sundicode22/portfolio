"use client"

import * as React from "react"
import { CloudUpload, ImageIcon, Loader2, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface CloudinaryUploaderProps {
  value: string
  publicId?: string
  cloudinaryConfigured: boolean
  folder?: string
  onChange: (next: { url: string; publicId?: string }) => void
}

export function CloudinaryUploader({
  value,
  publicId,
  cloudinaryConfigured,
  folder = "sundicode-portfolio",
  onChange,
}: CloudinaryUploaderProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = React.useState(false)
  const [dragActive, setDragActive] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [lastStorage, setLastStorage] = React.useState<
    "cloudinary" | "local" | null
  >(null)

  const handleFile = async (file: File) => {
    setError(null)
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("folder", folder)

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })
      const payload = (await res.json()) as {
        url?: string
        publicId?: string
        storage?: "cloudinary" | "local"
        error?: string
      }

      if (!res.ok || !payload.url) {
        setError(payload.error || "Upload failed.")
        return
      }

      setLastStorage(payload.storage ?? null)
      onChange({ url: payload.url, publicId: payload.publicId })
    } catch {
      setError("Network error while uploading image.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          {cloudinaryConfigured
            ? "Uploads directly to Cloudinary"
            : "Cloudinary keys missing — saving locally to /public/uploads"}
        </span>
        {lastStorage && (
          <Badge variant="outline" className="rounded-full text-[10px]">
            {lastStorage === "cloudinary" ? "Cloudinary" : "Local fallback"}
          </Badge>
        )}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragActive(true)
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragActive(false)
          const file = e.dataTransfer.files?.[0]
          if (file) void handleFile(file)
        }}
        className={cn(
          "relative flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-4 text-center transition-colors",
          dragActive
            ? "border-primary bg-primary/5"
            : "border-border/80 bg-muted/25 hover:bg-muted/40"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) void handleFile(file)
          }}
        />

        {value ? (
          <div className="w-full space-y-2.5">
            <div className="relative overflow-hidden rounded-xl border border-border/60 bg-background">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt="Uploaded preview"
                className="max-h-44 w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="rounded-full text-xs"
              >
                {uploading ? (
                  <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                ) : (
                  <CloudUpload className="mr-1.5 size-3.5" />
                )}
                Replace Image
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onChange({ url: "", publicId: undefined })}
                className="rounded-full text-xs text-destructive hover:text-destructive"
              >
                <Trash2 className="mr-1 size-3.5" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-2">
            <div className="flex size-10 items-center justify-center rounded-full border border-border/70 bg-background">
              {uploading ? (
                <Loader2 className="size-4 animate-spin text-muted-foreground" />
              ) : (
                <ImageIcon className="size-4 text-muted-foreground" />
              )}
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-medium">
                {uploading ? "Uploading image..." : "Drop an image or browse"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                PNG, JPG, WebP, AVIF up to 8MB
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="mt-1 rounded-full px-4 text-xs"
            >
              <CloudUpload className="mr-1.5 size-3.5" />
              Choose File
            </Button>
          </div>
        )}
      </div>

      <Input
        type="url"
        placeholder="Or paste an image URL (e.g. https://res.cloudinary.com/...)"
        value={value}
        onChange={(e) => onChange({ url: e.target.value, publicId })}
        className="h-9 rounded-xl text-xs"
      />

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
