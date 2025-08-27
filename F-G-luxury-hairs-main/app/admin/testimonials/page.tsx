"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Star, Edit, Trash2, CheckCircle } from "lucide-react"
import {
  getTestimonials,
  addTestimonial,
  updateTestimonial,
  approveTestimonial,
  deleteTestimonial,
} from "@/app/admin/actions"

interface Testimonial {
  id: string
  name: string
  rating: number
  text: string
  approved: boolean
}

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [newTestimonialName, setNewTestimonialName] = useState("")
  const [newTestimonialRating, setNewTestimonialRating] = useState(5)
  const [newTestimonialText, setNewTestimonialText] = useState("")
  const [isAdding, setIsAdding] = useState(false)

  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null)
  const [editingTestimonialName, setEditingTestimonialName] = useState("")
  const [editingTestimonialRating, setEditingTestimonialRating] = useState(5)
  const [editingTestimonialText, setEditingTestimonialText] = useState("")
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    const fetchedTestimonials = await getTestimonials()
    setTestimonials(fetchedTestimonials)
  }

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTestimonialName || !newTestimonialText) {
      alert("Please fill in all fields for the new testimonial.")
      return
    }

    setIsAdding(true)
    const result = await addTestimonial({
      name: newTestimonialName,
      rating: newTestimonialRating,
      text: newTestimonialText,
    })

    if (result.success) {
      setNewTestimonialName("")
      setNewTestimonialRating(5)
      setNewTestimonialText("")
      await fetchTestimonials() // Re-fetch to update UI
    }
    alert(result.message)
    setIsAdding(false)
  }

  const startEditing = (testimonial: Testimonial) => {
    setEditingTestimonialId(testimonial.id)
    setEditingTestimonialName(testimonial.name)
    setEditingTestimonialRating(testimonial.rating)
    setEditingTestimonialText(testimonial.text)
  }

  const handleUpdateTestimonial = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingTestimonialId || !editingTestimonialName || !editingTestimonialText) {
      alert("Please fill in all fields for editing the testimonial.")
      return
    }

    setIsUpdating(true)
    const result = await updateTestimonial(editingTestimonialId, {
      name: editingTestimonialName,
      rating: editingTestimonialRating,
      text: editingTestimonialText,
    })

    if (result.success) {
      cancelEditing()
      await fetchTestimonials() // Re-fetch to update UI
    }
    alert(result.message)
    setIsUpdating(false)
  }

  const handleApproveTestimonial = async (id: string) => {
    const result = await approveTestimonial(id)
    if (result.success) {
      await fetchTestimonials() // Re-fetch to update UI
    }
    alert(result.message)
  }

  const handleDeleteTestimonial = async (id: string) => {
    if (confirm("Are you sure you want to delete this testimonial?")) {
      const result = await deleteTestimonial(id)
      if (result.success) {
        await fetchTestimonials() // Re-fetch to update UI
      }
      alert(result.message)
    }
  }

  const cancelEditing = () => {
    setEditingTestimonialId(null)
    setEditingTestimonialName("")
    setEditingTestimonialRating(5)
    setEditingTestimonialText("")
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Manage Testimonials</h2>
      <p className="text-gray-600 dark:text-gray-300">Review, approve, edit, or delete client testimonials.</p>

      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-50">
            Pending & Approved Testimonials
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-600 dark:text-gray-300">Client Name</TableHead>
                <TableHead className="text-gray-600 dark:text-gray-300">Rating</TableHead>
                <TableHead className="text-gray-600 dark:text-gray-300">Testimonial</TableHead>
                <TableHead className="text-gray-600 dark:text-gray-300">Status</TableHead>
                <TableHead className="text-gray-600 dark:text-gray-300 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.map((testimonial) => (
                <TableRow key={testimonial.id}>
                  <TableCell className="font-medium text-gray-900 dark:text-gray-50">{testimonial.name}</TableCell>
                  <TableCell>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300 max-w-xs truncate">
                    {testimonial.text}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        testimonial.approved
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                      }`}
                    >
                      {testimonial.approved ? "Approved" : "Pending"}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    {!testimonial.approved && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleApproveTestimonial(testimonial.id)}
                        className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                        title="Approve"
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span className="sr-only">Approve</span>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => startEditing(testimonial)}
                      className="text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Edit</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteTestimonial(testimonial.id)}
                      className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      title="Delete"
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
            Note: This is a mock list of testimonials. Full management requires backend integration.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl text-gray-900 dark:text-gray-50">
            {editingTestimonialId ? "Edit Testimonial" : "Add New Testimonial"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={editingTestimonialId ? handleUpdateTestimonial : handleAddTestimonial} className="space-y-4">
            <div>
              <Label htmlFor="testimonial-name" className="dark:text-gray-300">
                Client Name
              </Label>
              <Input
                id="testimonial-name"
                placeholder="e.g., Jane Doe"
                value={editingTestimonialId ? editingTestimonialName : newTestimonialName}
                onChange={(e) =>
                  editingTestimonialId
                    ? setEditingTestimonialName(e.target.value)
                    : setNewTestimonialName(e.target.value)
                }
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                required
              />
            </div>
            <div>
              <Label htmlFor="testimonial-rating" className="dark:text-gray-300">
                Rating (1-5)
              </Label>
              <Input
                id="testimonial-rating"
                type="number"
                min="1"
                max="5"
                placeholder="5"
                value={editingTestimonialId ? editingTestimonialRating : newTestimonialRating}
                onChange={(e) =>
                  editingTestimonialId
                    ? setEditingTestimonialRating(Number.parseInt(e.target.value))
                    : setNewTestimonialRating(Number.parseInt(e.target.value))
                }
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                required
              />
            </div>
            <div>
              <Label htmlFor="testimonial-text" className="dark:text-gray-300">
                Testimonial Text
              </Label>
              <Textarea
                id="testimonial-text"
                placeholder="Enter testimonial text here..."
                value={editingTestimonialId ? editingTestimonialText : newTestimonialText}
                onChange={(e) =>
                  editingTestimonialId
                    ? setEditingTestimonialText(e.target.value)
                    : setNewTestimonialText(e.target.value)
                }
                className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                required
              />
            </div>
            <Button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
              disabled={editingTestimonialId ? isUpdating : isAdding}
            >
              {editingTestimonialId
                ? isUpdating
                  ? "Updating..."
                  : "Update Testimonial"
                : isAdding
                  ? "Adding..."
                  : "Add Testimonial"}
            </Button>
            {editingTestimonialId && (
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
