"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { User, Session } from "@supabase/supabase-js"
import { supabase, isSupabaseConfigured } from "@/lib/supabase-client"

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  error: string | null
  isConfigured: boolean
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock admin credentials
const MOCK_ADMIN = {
  email: "goodnessabengowe8@gmail.com",
  password: "123456789",
  user: {
    id: "mock-admin-id",
    email: "goodnessabengowe8@gmail.com",
    user_metadata: { name: "Admin User" },
    aud: "authenticated",
    role: "authenticated",
  },
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const isConfigured = isSupabaseConfigured()

  useEffect(() => {
    let mounted = true

    const initializeAuth = async () => {
      try {
        // Check for existing mock session in localStorage
        if (typeof window !== "undefined") {
          const mockSession = localStorage.getItem("mock-admin-session")
          if (mockSession) {
            try {
              const sessionData = JSON.parse(mockSession)
              // Check if session is still valid (not expired)
              if (sessionData.expires_at > Date.now()) {
                if (mounted) {
                  setUser(sessionData.user as User)
                  setSession(sessionData as Session)
                  console.log("Restored mock session for:", sessionData.user.email)
                }
              } else {
                // Session expired, remove it
                localStorage.removeItem("mock-admin-session")
              }
            } catch (e) {
              console.error("Error parsing mock session:", e)
              localStorage.removeItem("mock-admin-session")
            }
          }
        }

        // If Supabase is configured, also check for real session
        if (isConfigured) {
          const {
            data: { session },
            error,
          } = await supabase.auth.getSession()

          if (error) {
            console.error("Error getting Supabase session:", error)
          } else if (session && mounted) {
            setSession(session)
            setUser(session?.user ?? null)
            console.log("Restored Supabase session for:", session.user.email)
          }
        }
      } catch (err) {
        console.error("Error in initializeAuth:", err)
        setError("Failed to initialize authentication")
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    initializeAuth()

    // Listen for auth changes if Supabase is configured
    let subscription: any = null
    if (isConfigured) {
      const {
        data: { subscription: authSubscription },
      } = supabase.auth.onAuthStateChange(async (event, session) => {
        console.log("Supabase auth state changed:", event, session?.user?.email)

        if (mounted) {
          setSession(session)
          setUser(session?.user ?? null)
          setError(null)
        }
      })
      subscription = authSubscription
    }

    return () => {
      mounted = false
      if (subscription) {
        subscription.unsubscribe()
      }
    }
  }, [isConfigured])

  const signIn = async (email: string, password: string) => {
    try {
      setError(null)
      console.log("Attempting sign in with:", email)

      // Check mock admin credentials first
      if (email === MOCK_ADMIN.email && password === MOCK_ADMIN.password) {
        const mockSession = {
          user: MOCK_ADMIN.user,
          access_token: "mock-token",
          expires_at: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
          token_type: "bearer",
        }

        // Store in localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("mock-admin-session", JSON.stringify(mockSession))
        }

        setUser(mockSession.user as User)
        setSession(mockSession as Session)

        console.log("Mock authentication successful for:", email)
        return { error: null }
      }

      // If Supabase is configured, try real authentication
      if (isConfigured) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (!error) {
          console.log("Supabase authentication successful for:", email)
        }
        return { error }
      }

      // If neither mock nor Supabase auth worked
      console.log("Authentication failed for:", email)
      return { error: { message: "Invalid email or password" } }
    } catch (err) {
      console.error("Sign in error:", err)
      return { error: err }
    }
  }

  const signOut = async () => {
    try {
      setError(null)
      console.log("Signing out user:", user?.email)

      // Clear mock session
      if (typeof window !== "undefined") {
        localStorage.removeItem("mock-admin-session")
      }

      // Clear state
      setUser(null)
      setSession(null)

      // If Supabase is configured, also sign out from Supabase
      if (isConfigured) {
        await supabase.auth.signOut()
      }

      console.log("Sign out completed")
    } catch (err) {
      console.error("Sign out error:", err)
      setError("Failed to sign out")
    }
  }

  const value = {
    user,
    session,
    loading,
    error,
    isConfigured: true, // Always show as configured since we have mock auth
    signIn,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
