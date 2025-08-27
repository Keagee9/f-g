"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { Upload, Trash2, ImageIcon } from "lucide-react"
import { getGalleryImages, addGalleryImage, deleteGalleryImage } from "@/app/admin/actions"

interface GalleryImage {
  id: string
  src: string
  alt: string
}

export default function AdminGalleryPage() {
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [newImageAltText, setNewImageAltText] = useState("")
  const [newImageFile, setNewImageFile] = useState<File | null>(null)
  const [newImagePreviewUrl, setNewImagePreviewUrl] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    fetchGalleryImages()
  }, [])

  const fetchGalleryImages = async () => {
    const fetchedImages = await getGalleryImages()
    setGalleryImages(fetchedImages)
  }

  const uploadImageToBlob = async (file: File): Promise<string | null> => {
    try {
      const response = await fetch(`/api/upload?filename=${file.name}`, {
        method: "POST",
        body: file,
      })
      if (!response.ok) {
        throw new Error("Failed to upload image to Vercel Blob")
      }
      const blob = await response.json()
      return blob.url
    } catch (error) {
      console.error("Error uploading image:", error)
      alert("Failed to upload image. Please try again.")
      return null
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const reader = new FileReader()
      reader.onloadend = () => {
        setNewImageFile(file)
        setNewImagePreviewUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      setNewImageFile(null)
      setNewImagePreviewUrl(null)
    }
  }

  const handleUploadImage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newImageFile || !newImageAltText) {
      alert("Please select an image file and provide alt text.")
      return
    }

    setIsUploading(true)
    const imageUrl = await uploadImageToBlob(newImageFile)
    if (!imageUrl) {
      setIsUploading(false)
      return
    }

    const result = await addGalleryImage({
      src: imageUrl,
      alt: newImageAltText,
    })

    if (result.success) {
      setNewImageAltText("")
      setNewImageFile(null)
      setNewImagePreviewUrl(null)
      const fileInput = document.getElementById("image-upload") as HTMLInputElement
      if (fileInput) fileInput.value = ""
      await fetchGalleryImages() // Re-fetch to update UI
    }
    alert(result.message)
    setIsUploading(false)
  }

  const handleDeleteImage = async (id: string) => {
    if (confirm("Are you sure you want to delete this image?")) {
      const result = await deleteGalleryImage(id)
      if (result.success) {
        await fetchGalleryImages() // Re-fetch to update UI
      }
      alert(result.message)
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Manage Gallery</h2>
      <p className="text-gray-600 dark:text-gray-300">
        Upload new images or organize existing ones in your salon gallery.
      </p>

      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-50">Upload New Image</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUploadImage} className="space-y-4">
            <div>
              <Label htmlFor="image-upload" className="dark:text-gray-300">
                Select Image File
              </Label>
              <Input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                required
              />
              {newImagePreviewUrl && (
                <div className="mt-4 flex items-center space-x-4">
                  <ImageIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">Image Preview:</span>
                  <Image
                    src={newImagePreviewUrl || "/placeholder.svg"}
                    alt="New Image Preview"
                    width={80}
                    height={80}
                    className="rounded-md object-cover border border-gray-200 dark:border-gray-600"
                  />
                </div>
              )}
            </div>
            <div>
              <Label htmlFor="image-alt-text" className="dark:text-gray-300">
                Image Alt Text
              </Label>
              <Input
                id="image-alt-text"
                placeholder="e.g., Client with new balayage"
                value={newImageAltText}
                onChange={(e) => setNewImageAltText(e.target.value)}
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                required
              />
            </div>
            <Button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
              disabled={isUploading || !newImageFile || !newImageAltText}
            >
              {isUploading ? (
                "Uploading..."
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" /> Upload Image
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-50">Existing Gallery Images</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image) => (
              <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg shadow-md group">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={200}
                  height={200}
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => handleDeleteImage(image.id)}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    <Trash2 className="h-5 w-5" />
                    <span className="sr-only">Delete Image</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4 dark:text-gray-400">
            Note: This is a mock gallery. Full image management requires backend integration.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
