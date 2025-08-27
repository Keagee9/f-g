"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { getSiteSettings, updateSiteSettings } from "@/app/admin/actions"

export default function AdminDashboardPage() {
  const [tagline, setTagline] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [location, setLocation] = useState("")
  const [saveStatus, setSaveStatus] = useState<string | null>(null)
  const [isLoadingSettings, setIsLoadingSettings] = useState(true)
  const [isSavingSettings, setIsSavingSettings] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    setIsLoadingSettings(true)
    const settings = await getSiteSettings()
    if (settings) {
      setTagline(settings.tagline || "")
      setPhoneNumber(settings.phone_number || "")
      setLocation(settings.location || "")
    }
    setIsLoadingSettings(false)
  }

  const handleSaveChanges = async () => {
    setIsSavingSettings(true)
    const result = await updateSiteSettings({
      tagline,
      phone_number: phoneNumber,
      location,
    })

    if (result.success) {
      setSaveStatus("Site settings saved successfully!")
    } else {
      setSaveStatus(`Failed to save settings: ${result.message}`)
    }
    setIsSavingSettings(false)
    setTimeout(() => setSaveStatus(null), 3000) // Clear message after 3 seconds
  }

  if (isLoadingSettings) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-600 dark:text-gray-300">Loading site settings...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Welcome to the Admin Dashboard!</h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">Admin Panel - F&G Luxury Hair</div>
      </div>

      <p className="text-gray-600 dark:text-gray-300">
        From here, you can manage various aspects of your F&G Luxury Hair website.
      </p>

      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl text-gray-900 dark:text-gray-50">Site Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="tagline" className="dark:text-gray-300">
              Salon Tagline
            </Label>
            <Input
              id="tagline"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone" className="dark:text-gray-300">
              Phone Number
            </Label>
            <Input
              id="phone"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="location" className="dark:text-gray-300">
              Location
            </Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
            />
          </div>
          <Button
            onClick={handleSaveChanges}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
            disabled={isSavingSettings}
          >
            {isSavingSettings ? "Saving..." : "Save Changes"}
          </Button>
          {saveStatus && <p className="text-sm text-orange-600 mt-2 dark:text-orange-400">{saveStatus}</p>}
          <p className="text-sm text-blue-600 mt-2 dark:text-blue-400">
            Note: Changes are saved to your database when configured.
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-50">Manage Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4 dark:text-gray-300">View and manage client bookings and appointments.</p>
            <Link href="/admin/appointments">
              <Button
                variant="outline"
                className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900"
              >
                Go to Appointments
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-50">Manage Services</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4 dark:text-gray-300">
              Add, edit, or remove hair services and their variants.
            </p>
            <Link href="/admin/services">
              <Button
                variant="outline"
                className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900"
              >
                Go to Services
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-50">Manage Testimonials</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4 dark:text-gray-300">Approve, edit, or delete client reviews.</p>
            <Link href="/admin/testimonials">
              <Button
                variant="outline"
                className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900"
              >
                Go to Testimonials
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-50">Manage Gallery</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4 dark:text-gray-300">Upload new images or organize existing ones.</p>
            <Link href="/admin/gallery">
              <Button
                variant="outline"
                className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900"
              >
                Go to Gallery
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
