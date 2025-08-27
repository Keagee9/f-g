"use client"

import Link from "next/link"

export default function AdminTestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center p-8 bg-white rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">Admin Routing Test</h1>
        <p className="text-gray-600 mb-6">If you can see this page, routing is working!</p>

        <div className="space-y-4">
          <div>
            <Link
              href="/admin/login"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Go to Admin Login
            </Link>
          </div>

          <div>
            <Link href="/" className="inline-block bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700">
              Back to Home
            </Link>
          </div>
        </div>

        <div className="mt-8 p-4 bg-gray-50 rounded">
          <h3 className="font-bold mb-2">Debug Info:</h3>
          <p className="text-sm text-gray-600">
            Current URL: {typeof window !== "undefined" ? window.location.href : "Loading..."}
          </p>
        </div>
      </div>
    </div>
  )
}
