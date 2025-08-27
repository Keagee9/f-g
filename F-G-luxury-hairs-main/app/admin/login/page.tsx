"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, AlertCircle, Info } from "lucide-react"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  // Simple admin credentials
  const ADMIN_EMAIL = "goodnessabengowe8@gmail.com"
  const ADMIN_PASSWORD = "123456789"

  useEffect(() => {
    setMounted(true)
    console.log("Admin login page mounted successfully")
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    console.log("Login attempt with email:", email)

    try {
      // Simple credential check
      if (email.trim() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        console.log("Credentials match! Logging in...")

        // Store session data
        if (typeof window !== "undefined") {
          localStorage.setItem("admin-logged-in", "true")
          localStorage.setItem("admin-email", email.trim())
          console.log("Session stored successfully")
        }

        // Small delay to ensure localStorage is set
        setTimeout(() => {
          console.log("Redirecting to admin dashboard...")
          router.push("/admin")
        }, 100)
      } else {
        console.log("Invalid credentials provided")
        setError("Invalid email or password. Please check your credentials and try again.")
      }
    } catch (error) {
      console.error("Login error:", error)
      setError("An error occurred during login. Please try again.")
    }

    setIsLoading(false)
  }

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading admin login...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-950 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">F&G</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
                  F&G Luxury Hair
                </h1>
              </div>
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-50">Admin Login</CardTitle>
            <p className="text-gray-600 dark:text-gray-300">Sign in to manage your salon website</p>
          </CardHeader>
          <CardContent>
            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-md">
              <div className="flex items-start space-x-2 text-blue-800 dark:text-blue-200">
                <Info className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium">Demo Admin Credentials</h3>
                  <p className="text-sm mt-1">
                    Email: goodnessabengowe8@gmail.com
                    <br />
                    Password: 123456789
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <Label htmlFor="email" className="dark:text-gray-300">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                  disabled={isLoading}
                />
              </div>
              <div>
                <Label htmlFor="password" className="dark:text-gray-300">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 pr-10"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              {error && (
                <div className="flex items-center space-x-2 text-red-500 text-sm bg-red-50 dark:bg-red-950 p-3 rounded-md">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 disabled:opacity-50"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In to Admin Panel"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <a
                href="/"
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400"
              >
                ← Back to Main Website
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
