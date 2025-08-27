"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PlusCircle, Edit, Trash2, ImageIcon } from "lucide-react"
import Image from "next/image"
import { addService, getServices, updateService, deleteService } from "@/app/admin/actions"

interface Service {
  id: string
  name: string
  price: string
  duration: string
  image: string
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [newServiceName, setNewServiceName] = useState("")
  const [newServicePrice, setNewServicePrice] = useState("")
  const [newServiceDuration, setNewServiceDuration] = useState("")
  const [newServiceImageFile, setNewServiceImageFile] = useState<File | null>(null)
  const [newServiceImageUrl, setNewServiceImageUrl] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)

  const [editingServiceId, setEditingServiceId] = useState<string | null>(null)
  const [editingServiceName, setEditingServiceName] = useState("")
  const [editingServicePrice, setEditingServicePrice] = useState("")
  const [editingServiceDuration, setEditingServiceDuration] = useState("")
  const [editingServiceImageFile, setEditingServiceImageFile] = useState<File | null>(null)
  const [editingServiceImageUrl, setEditingServiceImageUrl] = useState<string | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    const fetchedServices = await getServices()
    setServices(fetchedServices)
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "new" | "edit") => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const reader = new FileReader()
      reader.onloadend = () => {
        if (type === "new") {
          setNewServiceImageFile(file)
          setNewServiceImageUrl(reader.result as string)
        } else {
          setEditingServiceImageFile(file)
          setEditingServiceImageUrl(reader.result as string)
        }
      }
      reader.readAsDataURL(file)
    } else {
      if (type === "new") {
        setNewServiceImageFile(null)
        setNewServiceImageUrl(null)
      } else {
        setEditingServiceImageFile(null)
        setEditingServiceImageUrl(null)
      }
    }
  }

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newServiceName || !newServicePrice || !newServiceDuration || !newServiceImageFile) {
      alert("Please fill in all fields and upload an image for the new service.")
      return
    }

    setIsAdding(true)
    const imageUrl = await uploadImageToBlob(newServiceImageFile)
    if (!imageUrl) {
      setIsAdding(false)
      return
    }

    const result = await addService({
      name: newServiceName,
      price: newServicePrice,
      duration: newServiceDuration,
      image: imageUrl,
    })

    if (result.success) {
      setNewServiceName("")
      setNewServicePrice("")
      setNewServiceDuration("")
      setNewServiceImageFile(null)
      setNewServiceImageUrl(null)
      const fileInput = document.getElementById("new-service-image") as HTMLInputElement
      if (fileInput) fileInput.value = ""
      await fetchServices() // Re-fetch to update UI
    }
    alert(result.message)
    setIsAdding(false)
  }

  const startEditing = (service: Service) => {
    setEditingServiceId(service.id)
    setEditingServiceName(service.name)
    setEditingServicePrice(service.price)
    setEditingServiceDuration(service.duration)
    setEditingServiceImageUrl(service.image) // Set current image for preview
    setEditingServiceImageFile(null) // Clear file input for new upload
  }

  const handleUpdateService = async (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !editingServiceId ||
      !editingServiceName ||
      !editingServicePrice ||
      !editingServiceDuration ||
      !editingServiceImageUrl
    ) {
      alert("Please fill in all fields and ensure an image is selected for editing the service.")
      return
    }

    setIsUpdating(true)
    let finalImageUrl = editingServiceImageUrl

    if (editingServiceImageFile) {
      const uploadedUrl = await uploadImageToBlob(editingServiceImageFile)
      if (!uploadedUrl) {
        setIsUpdating(false)
        return
      }
      finalImageUrl = uploadedUrl
    }

    const result = await updateService(editingServiceId, {
      name: editingServiceName,
      price: editingServicePrice,
      duration: editingServiceDuration,
      image: finalImageUrl,
    })

    if (result.success) {
      cancelEditing()
      await fetchServices() // Re-fetch to update UI
    }
    alert(result.message)
    setIsUpdating(false)
  }

  const handleDeleteService = async (id: string) => {
    if (confirm("Are you sure you want to delete this service?")) {
      const result = await deleteService(id)
      if (result.success) {
        await fetchServices() // Re-fetch to update UI
      }
      alert(result.message)
    }
  }

  const cancelEditing = () => {
    setEditingServiceId(null)
    setEditingServiceName("")
    setEditingServicePrice("")
    setEditingServiceDuration("")
    setEditingServiceImageFile(null)
    setEditingServiceImageUrl(null)
    const fileInput = document.getElementById("edit-service-image") as HTMLInputElement
    if (fileInput) fileInput.value = ""
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Manage Services</h2>
      <p className="text-gray-600 dark:text-gray-300">
        Add, edit, or remove hair services and their variants from your website.
      </p>

      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-50">Current Services</CardTitle>
          <Button
            onClick={() => {
              cancelEditing() // Clear editing state when adding new
              setNewServiceName("")
              setNewServicePrice("")
              setNewServiceDuration("")
              setNewServiceImageFile(null)
              setNewServiceImageUrl(null)
              const fileInput = document.getElementById("new-service-image") as HTMLInputElement
              if (fileInput) fileInput.value = ""
            }}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Add New Service
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-600 dark:text-gray-300">Image</TableHead>
                <TableHead className="text-gray-600 dark:text-gray-300">Service Name</TableHead>
                <TableHead className="text-gray-600 dark:text-gray-300">Price</TableHead>
                <TableHead className="text-gray-600 dark:text-gray-300">Duration</TableHead>
                <TableHead className="text-gray-600 dark:text-gray-300 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell>
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.name}
                      width={48}
                      height={48}
                      className="rounded-md object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium text-gray-900 dark:text-gray-50">{service.name}</TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">{service.price}</TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">{service.duration}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => startEditing(service)}
                      className="text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
                      title="Edit Service"
                    >
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Edit</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteService(service.id)}
                      className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      title="Delete Service"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="text-sm text-gray-500 mt-4 dark:text-gray-400">
            Note: This is a mock list of services. Full management requires backend integration.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl text-gray-900 dark:text-gray-50">
            {editingServiceId ? "Edit Service" : "Add New Service"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={editingServiceId ? handleUpdateService : handleAddService} className="space-y-4">
            <div>
              <Label htmlFor="service-name" className="dark:text-gray-300">
                Service Name
              </Label>
              <Input
                id="service-name"
                placeholder="e.g., New Braiding Style"
                value={editingServiceId ? editingServiceName : newServiceName}
                onChange={(e) =>
                  editingServiceId ? setEditingServiceName(e.target.value) : setNewServiceName(e.target.value)
                }
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                required
              />
            </div>
            <div>
              <Label htmlFor="service-price" className="dark:text-gray-300">
                Price
              </Label>
              <Input
                id="service-price"
                placeholder="$XXX.XX"
                value={editingServiceId ? editingServicePrice : newServicePrice}
                onChange={(e) =>
                  editingServiceId ? setEditingServicePrice(e.target.value) : setNewServicePrice(e.target.value)
                }
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                required
              />
            </div>
            <div>
              <Label htmlFor="service-duration" className="dark:text-gray-300">
                Duration
              </Label>
              <Input
                id="service-duration"
                placeholder="e.g., 180 min"
                value={editingServiceId ? editingServiceDuration : newServiceDuration}
                onChange={(e) =>
                  editingServiceId ? setEditingServiceDuration(e.target.value) : setNewServiceDuration(e.target.value)
                }
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                required
              />
            </div>
            <div>
              <Label
                htmlFor={editingServiceId ? "edit-service-image" : "new-service-image"}
                className="dark:text-gray-300"
              >
                Service Image
              </Label>
              <Input
                id={editingServiceId ? "edit-service-image" : "new-service-image"}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, editingServiceId ? "edit" : "new")}
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
              />
              {(editingServiceId && editingServiceImageUrl) || (!editingServiceId && newServiceImageUrl) ? (
                <div className="mt-4 flex items-center space-x-4">
                  <ImageIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">Image Preview:</span>
                  <Image
                    src={(editingServiceId ? editingServiceImageUrl : newServiceImageUrl) || "/placeholder.svg"}
                    alt="Service Image Preview"
                    width={80}
                    height={80}
                    className="rounded-md object-cover border border-gray-200 dark:border-gray-600"
                  />
                </div>
              ) : null}
            </div>
            <Button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
              disabled={editingServiceId ? isUpdating : isAdding}
            >
              {editingServiceId
                ? isUpdating
                  ? "Updating..."
                  : "Update Service"
                : isAdding
                  ? "Adding..."
                  : "Save New Service"}
            </Button>
            {editingServiceId && (
              <Button
                type="button"
                variant="outline"
                onClick={cancelEditing}
                className="ml-2 border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 bg-transparent"
              >
                Cancel Edit
              </Button>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
