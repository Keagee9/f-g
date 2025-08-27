"use server"

import { getSupabaseClient } from "@/lib/supabase"
import { revalidatePath } from "next/cache"

// Helper to get Supabase client and handle errors
function getClient() {
  const supabase = getSupabaseClient()
  if (!supabase) {
    console.warn("Supabase client not initialized. Using mock data.")
    return null
  }
  return supabase
}

// Mock data for when Supabase is not configured
const mockServices = [
  { id: "1", name: "Box Braids", price: "$180", duration: "210 min", image: "/images/box.png" },
  { id: "2", name: "Knotless Braids", price: "$230", duration: "300 min", image: "/images/knotless.png" },
]

const mockTestimonials = [
  { id: "1", name: "Sarah Johnson", rating: 5, text: "Amazing service!", approved: true },
  { id: "2", name: "Maria Rodriguez", rating: 5, text: "Love my new look!", approved: true },
]

const mockGalleryImages = [
  { id: "1", src: "/images/gallery-1.jpg", alt: "Hair transformation 1" },
  { id: "2", src: "/images/gallery-2.jpg", alt: "Hair transformation 2" },
]

const mockSiteSettings = {
  id: "1",
  tagline: "Transform Your Look with F&G Luxury Hairs Care",
  phone_number: "(323) 471-8770",
  location: "Los Angeles, CA",
}

// --- Services Actions ---

interface Service {
  id: string
  name: string
  price: string
  duration: string
  image: string
}

export async function getServices(): Promise<Service[]> {
  const supabase = getClient()
  if (!supabase) {
    return mockServices
  }

  try {
    const { data, error } = await supabase.from("services").select("*").order("name", { ascending: true })
    if (error) {
      console.error("Error fetching services:", error)
      return mockServices
    }
    return data as Service[]
  } catch (e: any) {
    console.error("Failed to get services:", e.message)
    return mockServices
  }
}

export async function addService(serviceData: Omit<Service, "id">) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { data, error } = await supabase.from("services").insert(serviceData).select()
    if (error) {
      console.error("Error adding service:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/services")
    return { success: true, message: "Service added successfully!", data: data[0] }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

export async function updateService(id: string, serviceData: Partial<Omit<Service, "id">>) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { data, error } = await supabase.from("services").update(serviceData).eq("id", id).select()
    if (error) {
      console.error("Error updating service:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/services")
    return { success: true, message: "Service updated successfully!", data: data[0] }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

export async function deleteService(id: string) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { error } = await supabase.from("services").delete().eq("id", id)
    if (error) {
      console.error("Error deleting service:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/services")
    return { success: true, message: "Service deleted successfully!" }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

// --- Testimonials Actions ---

interface Testimonial {
  id: string
  name: string
  rating: number
  text: string
  approved: boolean
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = getClient()
  if (!supabase) {
    return mockTestimonials
  }

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("approved", { ascending: true })
      .order("name", { ascending: true })
    if (error) {
      console.error("Error fetching testimonials:", error)
      return mockTestimonials
    }
    return data as Testimonial[]
  } catch (e: any) {
    console.error("Failed to get testimonials:", e.message)
    return mockTestimonials
  }
}

export async function addTestimonial(testimonialData: Omit<Testimonial, "id" | "approved">) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .insert({ ...testimonialData, approved: false })
      .select()
    if (error) {
      console.error("Error adding testimonial:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/testimonials")
    return { success: true, message: "Testimonial added successfully! Pending approval.", data: data[0] }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

export async function updateTestimonial(id: string, testimonialData: Partial<Omit<Testimonial, "id">>) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { data, error } = await supabase.from("testimonials").update(testimonialData).eq("id", id).select()
    if (error) {
      console.error("Error updating testimonial:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/testimonials")
    return { success: true, message: "Testimonial updated successfully!", data: data[0] }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

export async function approveTestimonial(id: string) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { data, error } = await supabase.from("testimonials").update({ approved: true }).eq("id", id).select()
    if (error) {
      console.error("Error approving testimonial:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/testimonials")
    return { success: true, message: "Testimonial approved!", data: data[0] }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

export async function deleteTestimonial(id: string) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { error } = await supabase.from("testimonials").delete().eq("id", id)
    if (error) {
      console.error("Error deleting testimonial:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/testimonials")
    return { success: true, message: "Testimonial deleted successfully!" }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

// --- Gallery Actions ---

interface GalleryImage {
  id: string
  src: string
  alt: string
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  const supabase = getClient()
  if (!supabase) {
    return mockGalleryImages
  }

  try {
    const { data, error } = await supabase.from("gallery_images").select("*").order("id", { ascending: false })
    if (error) {
      console.error("Error fetching gallery images:", error)
      return mockGalleryImages
    }
    return data as GalleryImage[]
  } catch (e: any) {
    console.error("Failed to get gallery images:", e.message)
    return mockGalleryImages
  }
}

export async function addGalleryImage(imageData: Omit<GalleryImage, "id">) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { data, error } = await supabase.from("gallery_images").insert(imageData).select()
    if (error) {
      console.error("Error adding gallery image:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/gallery")
    return { success: true, message: "Gallery image added successfully!", data: data[0] }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

export async function deleteGalleryImage(id: string) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    const { error } = await supabase.from("gallery_images").delete().eq("id", id)
    if (error) {
      console.error("Error deleting gallery image:", error)
      return { success: false, message: error.message }
    }
    revalidatePath("/admin/gallery")
    return { success: true, message: "Gallery image deleted successfully!" }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}

// --- Site Settings Actions ---

interface SiteSettings {
  id: string
  tagline: string
  phone_number: string
  location: string
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const supabase = getClient()
  if (!supabase) {
    return mockSiteSettings
  }

  try {
    const { data, error } = await supabase.from("site_settings").select("*").single()
    if (error && error.code !== "PGRST116") {
      console.error("Error fetching site settings:", error)
      return mockSiteSettings
    }
    return data as SiteSettings | null
  } catch (e: any) {
    console.error("Failed to get site settings:", e.message)
    return mockSiteSettings
  }
}

export async function updateSiteSettings(settingsData: Partial<Omit<SiteSettings, "id">>) {
  const supabase = getClient()
  if (!supabase) {
    return { success: false, message: "Database not configured. Using mock data." }
  }

  try {
    // Assuming there's only one row for site settings, we'll update the first one found
    const { data: existingSettings, error: fetchError } = await supabase
      .from("site_settings")
      .select("id")
      .limit(1)
      .single()

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error("Error fetching existing site settings ID:", fetchError)
      return { success: false, message: fetchError.message }
    }

    let result
    if (existingSettings) {
      // Update existing settings
      const { data, error } = await supabase
        .from("site_settings")
        .update(settingsData)
        .eq("id", existingSettings.id)
        .select()
      result = { data, error }
    } else {
      // Insert new settings if none exist (should be handled by initial SQL, but as a fallback)
      const { data, error } = await supabase.from("site_settings").insert(settingsData).select()
      result = { data, error }
    }

    if (result.error) {
      console.error("Error updating site settings:", result.error)
      return { success: false, message: result.error.message }
    }
    revalidatePath("/admin") // Revalidate the admin dashboard page
    return { success: true, message: "Site settings updated successfully!", data: result.data[0] }
  } catch (e: any) {
    return { success: false, message: e.message }
  }
}
