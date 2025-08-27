"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LogOut, User } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function AdminHeader() {
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const router = useRouter()

  const handleLogout = async () => {
    setIsLoggingOut(true)

    // Clear session
    if (typeof window !== "undefined") {
      localStorage.removeItem("admin-logged-in")
      localStorage.removeItem("admin-email")
    }

    console.log("Logged out, redirecting to login")
    router.push("/admin/login")
    setIsLoggingOut(false)
  }

  const userEmail = typeof window !== "undefined" ? localStorage.getItem("admin-email") : null

  return (
    <header className="flex items-center justify-between h-16 px-6 border-b bg-white dark:bg-gray-800 dark:border-gray-700">
      <Link href="/admin" className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">F&G</span>
        </div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50">Admin Dashboard</h1>
      </Link>

      <div className="flex items-center space-x-4">
        {userEmail && (
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
            <User className="w-4 h-4" />
            <span>{userEmail}</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-600 hover:text-orange-600 dark:text-gray-300 dark:hover:text-orange-400"
          onClick={handleLogout}
          disabled={isLoggingOut}
        >
          <LogOut className="w-4 h-4 mr-2" />
          {isLoggingOut ? "Signing out..." : "Sign Out"}
        </Button>
      </div>
    </header>
  )
}
