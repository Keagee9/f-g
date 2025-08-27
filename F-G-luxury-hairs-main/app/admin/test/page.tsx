export default function AdminTestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Admin Test Page</h1>
        <p>If you can see this, admin routing is working!</p>
        <a href="/admin/login" className="text-blue-600 hover:underline">
          Go to Admin Login
        </a>
      </div>
    </div>
  )
}
