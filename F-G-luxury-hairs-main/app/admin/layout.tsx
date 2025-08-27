"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AdminHeader } from "@/components/admin-header"
import { AdminSidebar } from "@/components/admin-sidebar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = () => {
      try {
        if (typeof window !== "undefined") {
          const loggedIn = localStorage.getItem("admin-logged-in")
          const adminEmail = localStorage.getItem("admin-email")

          console.log("Checking auth - logged in:", loggedIn, "email:", adminEmail)

          if (loggedIn === "true" && adminEmail) {
            setIsAuthenticated(true)
            console.log("User is authenticated")
          } else {
            console.log("User not authenticated, redirecting to login")
            setIsAuthenticated(false)
            router.push("/admin/login")
          }
        } else {
          console.log("Window not available, waiting...")
          setTimeout(checkAuth, 100)
          return
        }
      } catch (error) {
        console.error("Auth check error:", error)
        router.push("/admin/login")
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect via useEffect
  }

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-950">
      <AdminSidebar />
      <div className="flex flex-col flex-1">
        <AdminHeader />
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}
