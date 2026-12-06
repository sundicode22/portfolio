import { Suspense } from "react"
import type { Metadata } from "next"
import { connection } from "next/server"
import { AdminShell } from "@/components/admin/admin-shell"
import { isAdminAuthenticated, isUsingDefaultAdminPassword } from "@/lib/auth"
import { isCloudinaryConfigured } from "@/lib/cloudinary"

export const metadata: Metadata = {
  title: "Admin Studio",
  description: "Manage portfolio projects, Cloudinary assets, and CV content.",
  robots: {
    index: false,
    follow: false,
  },
}

async function AdminAuthShell({ children }: { children: React.ReactNode }) {
  await connection()
  const authenticated = await isAdminAuthenticated()

  return (
    <AdminShell
      authenticated={authenticated}
      cloudinaryConfigured={isCloudinaryConfigured()}
      usingDefaultPassword={isUsingDefaultAdminPassword()}
    >
      {children}
    </AdminShell>
  )
}

function AdminLayoutFallback() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 px-4 pt-6 sm:px-6">
      <div className="h-14 w-full animate-pulse rounded-full border border-border/60 bg-muted/40" />
      <div className="h-64 w-full animate-pulse rounded-3xl border border-border/60 bg-muted/30" />
    </div>
  )
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Suspense fallback={<AdminLayoutFallback />}>
      <AdminAuthShell>{children}</AdminAuthShell>
    </Suspense>
  )
}
