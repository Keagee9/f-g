import Link from "next/link"
import { LayoutDashboard, Scissors, MessageSquare, ImageIcon, Settings, Calendar } from "lucide-react"

export function AdminSidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col p-4">
      <nav className="space-y-2">
        <Link
          href="/admin"
          className="flex items-center space-x-3 px-4 py-2 rounded-md hover:bg-gray-800 transition-colors"
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <Link
          href="/admin/appointments"
          className="flex items-center space-x-3 px-4 py-2 rounded-md hover:bg-gray-800 transition-colors"
        >
          <Calendar className="w-5 h-5" />
          <span>Appointments</span>
        </Link>
        <Link
          href="/admin/services"
          className="flex items-center space-x-3 px-4 py-2 rounded-md hover:bg-gray-800 transition-colors"
        >
          <Scissors className="w-5 h-5" />
          <span>Services</span>
        </Link>
        <Link
          href="/admin/testimonials"
          className="flex items-center space-x-3 px-4 py-2 rounded-md hover:bg-gray-800 transition-colors"
        >
          <MessageSquare className="w-5 h-5" />
          <span>Testimonials</span>
        </Link>
        <Link
          href="/admin/gallery"
          className="flex items-center space-x-3 px-4 py-2 rounded-md hover:bg-gray-800 transition-colors"
        >
          <ImageIcon className="w-5 h-5" />
          <span>Gallery</span>
        </Link>
        <Link
          href="/admin/settings"
          className="flex items-center space-x-3 px-4 py-2 rounded-md hover:bg-gray-800 transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </Link>
      </nav>
    </aside>
  )
}
