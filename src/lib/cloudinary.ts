import { v2 as cloudinary } from "cloudinary"

export interface CloudinaryUploadResult {
  url: string
  publicId?: string
  width?: number
  height?: number
  storage: "cloudinary" | "local"
}

export function isCloudinaryConfigured(): boolean {
  if (process.env.CLOUDINARY_URL) {
    return true
  }
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  )
}

function configureCloudinary() {
  if (process.env.CLOUDINARY_URL) {
    cloudinary.config({ secure: true })
    return
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  })
}

export async function uploadBufferToCloudinary(
  buffer: Buffer,
  folder = "sundicode-portfolio"
): Promise<CloudinaryUploadResult> {
  configureCloudinary()

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [{ quality: "auto", fetch_format: "auto" }],
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Cloudinary upload returned no result"))
          return
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
          storage: "cloudinary",
        })
      }
    )

    stream.end(buffer)
  })
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  if (!isCloudinaryConfigured() || !publicId) return
  configureCloudinary()
  await cloudinary.uploader.destroy(publicId)
}
