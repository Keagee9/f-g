"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Phone, MapPin, Clock, Instagram, Facebook, MessageCircle, Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  const [showBobBraidsOptions, setShowBobBraidsOptions] = useState(false)
  const [showBohemianBraidsOptions, setShowBohemianBraidsOptions] = useState(false)
  const [contactFormStatus, setContactFormStatus] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const services = [
    {
      name: "Bob Braids",
      price: "See options",
      duration: "Varies",
      image: "/images/bob.png",
      variants: [
        {
          id: "bob-braids-small",
          name: "Bob Braids Small",
          price: "350.00",
          duration: "5 hours",
          description: "Hair included.",
        },
        {
          id: "bob-braids-medium",
          name: "Bob Braids Medium",
          price: "280.00",
          duration: "4 hours",
          description: "Hair included.",
        },
        {
          id: "bob-braids-large",
          name: "Bob Braids Large",
          price: "200.00",
          duration: "3 hours",
          description: "Hair included.",
        },
      ],
    },
    {
      name: "Bohemian Braids",
      price: "See options",
      duration: "Varies",
      image: "/images/bohemian-braids.png",
      variants: [
        {
          id: "bohemian-knotless-small",
          name: "Bohemian Knotless Braids, Small Size",
          price: "350.00",
          duration: "5 hours",
          description: "Hair is Included",
        },
        {
          id: "bohemian-knotless-medium",
          name: "Bohemian Knotless Braids, Medium Size",
          price: "280.00",
          duration: "4 hours",
          description: "Hair is Included",
        },
        {
          id: "bohemian-knotless-large",
          name: "Bohemian Knotless Braids, Large Size",
          price: "200.00",
          duration: "3 hours",
          description: "Hair is included.",
        },
      ],
    },
    {
      name: "Box Braids",
      price: "From $180",
      duration: "210 min",
      image: "/images/box.png",
    },
    {
      name: "Butterfly Locs",
      price: "From $220",
      duration: "270 min",
      image: "/images/butterfly-locs.png",
    },
    {
      name: "Crochet Braids",
      price: "From $130",
      duration: "150 min",
      image: "/images/crochet.png",
    },
    {
      name: "Feed In Ponytail",
      price: "From $100",
      duration: "120 min",
      image: "/images/n.png",
    },
    {
      name: "Fulani Braid",
      price: "From $190",
      duration: "240 min",
      image: "/images/fulani.png",
    },
    {
      name: "Goddess Braids",
      price: "From $210",
      duration: "270 min",
      image: "/images/goddess.png",
    },
    {
      name: "Individual Crochet Locs",
      price: "From $170",
      duration: "200 min",
      image: "/images/individual.png",
    },
    {
      name: "Knotless Braids",
      price: "From $230",
      duration: "300 min",
      image: "/images/knotless.png",
    },
    {
      name: "Lemonade Braids",
      price: "From $160",
      duration: "180 min",
      image: "/images/lemonade.png",
    },
    {
      name: "Passion Twists",
      price: "From $170",
      duration: "210 min",
      image: "/images/crochet.png",
    },
    {
      name: "Senegalese Twist",
      price: "From $180",
      duration: "240 min",
      image: "/images/senegalese.png",
    },
    {
      name: "Sew-In",
      price: "From $140",
      duration: "150 min",
      image: "/images/sew.png",
    },
    {
      name: "Stitch Braids",
      price: "From $120",
      duration: "150 min",
      image: "/images/stitch.png",
    },
    {
      name: "Take Down",
      price: "From $50",
      duration: "60 min",
      image: "/images/take.png",
    },
    {
      name: "Touch up",
      price: "From $70",
      duration: "90 min",
      image: "/images/touch.png",
    },
    {
      name: "Wig Install",
      price: "From $100",
      duration: "120 min",
      image: "/images/wig.png",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "Absolutely amazing experience! The stylists are so talented and the salon has such a luxurious feel. My hair has never looked better!",
      service: "Hair Coloring & Cut",
    },
    {
      name: "Maria Rodriguez",
      rating: 5,
      text: "F&G Luxury Hair transformed my look completely. The balayage technique they used is flawless. Highly recommend!",
      service: "Balayage",
    },
    {
      name: "Jennifer Chen",
      rating: 5,
      text: "Professional, clean, and the results speak for themselves. This is now my go-to salon for all hair needs.",
      service: "Keratin Treatment",
    },
  ]

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false) // Close mobile menu after navigation
  }

  // Phone call function
  const handlePhoneCall = () => {
    window.open("tel:+13234718770", "_self")
  }

  // Contact form submission
  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("Contact form submitted!")
    setContactFormStatus("Message sent successfully! We'll get back to you soon.")
    e.currentTarget.reset()
    setTimeout(() => setContactFormStatus(null), 5000)
  }

  // Social media link handlers
  const handleSocialClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="bg-white shadow-sm border-b dark:bg-gray-800 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo - clickable to scroll to top */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">F&G</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
                  F&G Luxury Hair
                </h1>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400"
              >
                Contact
              </button>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={handlePhoneCall}
                className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>(323) 471-8770</span>
              </button>
              <Link href="/consultation">
                <Button
                  variant="ghost"
                  className="text-blue-700 hover:text-blue-800 text-sm px-4 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Book Consultation
                </Button>
              </Link>
              <Link href="/admin/login">
                <Button
                  variant="ghost"
                  className="text-gray-700 hover:text-orange-600 text-sm px-4 dark:text-gray-300 dark:hover:text-orange-400"
                >
                  Admin Login
                </Button>
              </Link>
              <ThemeToggle />
              <Link href="/booking">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm px-6">
                  Book Now
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <ThemeToggle />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-orange-600 dark:text-gray-300 dark:hover:text-orange-400"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 dark:border-gray-700 py-4">
              <nav className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-left text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("gallery")}
                  className="text-left text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400"
                >
                  Gallery
                </button>
                <button
                  onClick={() => scrollToSection("testimonials")}
                  className="text-left text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400"
                >
                  Reviews
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-left text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400"
                >
                  Contact
                </button>
                <button
                  onClick={handlePhoneCall}
                  className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>(323) 471-8770</span>
                </button>
                <Link href="/consultation" onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className="text-blue-700 hover:text-blue-800 text-sm px-0 justify-start dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Book Consultation
                  </Button>
                </Link>
                <Link href="/admin/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className="text-gray-700 hover:text-orange-600 text-sm px-0 justify-start dark:text-gray-300 dark:hover:text-orange-400"
                  >
                    Admin Login
                  </Button>
                </Link>
                <Link href="/booking" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm w-full">
                    Book Now
                  </Button>
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-orange-100 text-orange-800 hover:bg-orange-200 dark:bg-orange-900 dark:text-orange-200 dark:hover:bg-orange-800">
                Premium Hair Salon
              </Badge>
              <h2 className="text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6 leading-tight">
                Transform Your Look with
                <span className="bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
                  {" "}
                  F&G Luxury Hairs Care
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Experience the finest in hair styling, coloring, and treatments at F&G Luxury Hair. Our expert stylists
                create stunning looks tailored just for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/booking">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 w-full sm:w-auto"
                  >
                    Book Appointment
                  </Button>
                </Link>
                <Link href="/consultation">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-blue-300 text-blue-700 hover:bg-blue-50 bg-transparent dark:border-blue-600 dark:text-blue-400 dark:hover:bg-blue-900 w-full sm:w-auto"
                  >
                    Book Consultation
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("services")}
                  className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900 w-full sm:w-auto"
                >
                  View Services
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center bg-rose-50 dark:bg-rose-950">
                <Image
                  src="/images/fg-luxury-hairs-logo.png"
                  alt="F&G Luxury Hairs Logo"
                  width={600}
                  height={600}
                  className="object-contain w-full h-full p-8"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg dark:bg-gray-800">
                <div className="flex items-center space-x-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-50">5.0 Rating</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">200+ Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-orange-100 text-orange-800 hover:bg-orange-200 dark:bg-orange-900 dark:text-orange-200 dark:hover:bg-orange-800">
              Our Services
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">Premium Hair Services</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From cuts and colors to treatments and styling, we offer comprehensive hair services using the finest
              products and latest techniques.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 dark:border-gray-700"
              >
                <div className="aspect-video overflow-hidden rounded-t-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <Image
                    src={service.image || "/placeholder.svg?height=300&width=400"}
                    alt={service.name}
                    width={400}
                    height={300}
                    className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg?height=300&width=400&text=Service+Image"
                    }}
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-2">{service.name}</h3>
                  {service.variants ? (
                    <>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-2xl font-bold text-orange-600">{service.price}</span>
                        <div className="flex items-center text-gray-500 dark:text-gray-400">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-sm">{service.duration}</span>
                        </div>
                      </div>
                      <Button
                        onClick={() => {
                          if (service.name === "Bob Braids") {
                            setShowBobBraidsOptions(!showBobBraidsOptions)
                          } else if (service.name === "Bohemian Braids") {
                            setShowBohemianBraidsOptions(!showBohemianBraidsOptions)
                          }
                        }}
                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                      >
                        {service.name === "Bob Braids"
                          ? showBobBraidsOptions
                            ? "Hide Options"
                            : "View Options"
                          : service.name === "Bohemian Braids"
                            ? showBohemianBraidsOptions
                              ? "Hide Options"
                              : "View Options"
                            : "View Options"}
                      </Button>
                      {(service.name === "Bob Braids" && showBobBraidsOptions) ||
                      (service.name === "Bohemian Braids" && showBohemianBraidsOptions) ? (
                        <div className="space-y-4 mt-4">
                          {service.variants.map((variant, variantIndex) => (
                            <div key={variantIndex} className="border-t pt-4 dark:border-gray-700">
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-medium text-lg text-gray-900 dark:text-gray-50">{variant.name}</h4>
                                <span className="text-xl font-bold text-orange-600">${variant.price}</span>
                              </div>
                              <div className="flex items-center text-gray-500 dark:text-gray-400 mb-2">
                                <Clock className="w-4 h-4 mr-1" />
                                <span className="text-sm">{variant.duration}</span>
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{variant.description}</p>
                              <Link href={`/booking?serviceId=${variant.id}`}>
                                <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
                                  Select & Book
                                </Button>
                              </Link>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-2xl font-bold text-orange-600">{service.price}</span>
                        <div className="flex items-center text-gray-500 dark:text-gray-400">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-sm">{service.duration}</span>
                        </div>
                      </div>
                      <Link href="/booking">
                        <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
                          Book Service
                        </Button>
                      </Link>
                    </>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="py-20 bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-950"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-rose-100 text-rose-800 hover:bg-rose-200 dark:bg-rose-900 dark:text-rose-200 dark:hover:bg-rose-800">
              Our Work
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">Hair Transformation Gallery</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              See the stunning transformations our talented stylists have created for our clients.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "/images/gallery-1.jpg",
              "/images/gallery-2.jpg",
              "/images/gallery-3.jpg",
              "/images/gallery-4.jpg",
              "/images/gallery-5.jpg",
              "/images/gallery-6.jpg",
              "/images/gallery-7.jpg",
              "/images/gallery-8.jpg",
            ].map((src, index) => (
              <div
                key={index}
                className="aspect-square overflow-hidden rounded-lg shadow-lg group cursor-pointer bg-gray-100 dark:bg-gray-800 flex items-center justify-center"
                onClick={() => {
                  window.open(src, "_blank")
                }}
              >
                <Image
                  src={src || "/placeholder.svg?height=300&width=300"}
                  alt={`Hair transformation ${index + 1}`}
                  width={300}
                  height={300}
                  className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg?height=300&width=300&text=Gallery+Image"
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-rose-100 text-rose-800 hover:bg-rose-200 dark:bg-rose-900 dark:text-rose-200 dark:hover:bg-rose-800">
              Client Reviews
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients about their experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg dark:bg-gray-800 dark:border-gray-700">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-50">{testimonial.name}</p>
                    <p className="text-sm text-orange-600">{testimonial.service}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-b from-rose-50 to-white dark:from-gray-900 dark:to-gray-950"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge className="mb-4 bg-rose-100 text-rose-800 hover:bg-rose-200 dark:bg-rose-900 dark:text-rose-200 dark:hover:bg-rose-800">
                Get In Touch
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Visit Our Luxury Salon</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Ready to transform your look? Contact us to schedule your appointment or visit our salon.
              </p>

              <div className="space-y-6">
                <button
                  onClick={handlePhoneCall}
                  className="flex items-center space-x-4 w-full text-left hover:bg-gray-50 dark:hover:bg-gray-800 p-3 rounded-lg transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-50">Phone</p>
                    <p className="text-gray-600 dark:text-gray-300">(323) 471-8770</p>
                  </div>
                </button>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-rose-600 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-50">Location</p>
                    <p className="text-gray-600 dark:text-gray-300">Los Angeles, CA</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-50">Hours</p>
                    <p className="text-gray-600 dark:text-gray-300">Mon-Sat: 9AM-7PM, Sun: 10AM-5PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <p className="font-semibold text-gray-900 dark:text-gray-50 mb-4">Follow Us</p>
                <div className="flex space-x-4">
                  <button
                    onClick={() =>
                      handleSocialClick(
                        "https://www.instagram.com/fgluxuryhair12?igsh=MW1xZjFoamlrNjkzMw==&utm_source=ig_contact_invite",
                      )
                    }
                    className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Instagram className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      handleSocialClick(
                        "https://www.facebook.com/goodnessoluchi.abengowe?mibextid=wwXIfr&mibextid=wwXIfr",
                      )
                    }
                    className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleSocialClick("https://wa.me/qr/YY3IRBADAQJGK1")}
                    className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <Card className="border-0 shadow-xl dark:bg-gray-800 dark:border-gray-700">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">Send us a message</h3>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                        name="firstName"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                        name="lastName"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      name="email"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Phone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      name="phone"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      name="message"
                      required
                    ></textarea>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3"
                  >
                    Send Message
                  </Button>
                  {contactFormStatus && (
                    <p className="mt-4 text-center text-sm text-orange-600 dark:text-orange-400">{contactFormStatus}</p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="sm:col-span-2 md:col-span-2">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center space-x-3 mb-4 hover:opacity-80 transition-opacity"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">F&G</span>
                </div>
                <h3 className="text-xl font-bold">F&G Luxury Hair</h3>
              </button>
              <p className="text-gray-400 mb-4">
                Transform your look with our premium hair services. Experience luxury and style at F&G Luxury Hair.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() =>
                    handleSocialClick(
                      "https://www.instagram.com/fgluxuryhair12?igsh=MW1xZjFoamlrNjkzMw==&utm_source=ig_contact_invite",
                    )
                  }
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </button>
                <button
                  onClick={() =>
                    handleSocialClick(
                      "https://www.facebook.com/goodnessoluchi.abengowe?mibextid=wwXIfr&mibextid=wwXIfr",
                    )
                  }
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleSocialClick("https://wa.me/qr/YY3IRBADAQJGK1")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="hover:text-white transition-colors text-left"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("gallery")}
                    className="hover:text-white transition-colors text-left"
                  >
                    Gallery
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("testimonials")}
                    className="hover:text-white transition-colors text-left"
                  >
                    Reviews
                  </button>
                </li>
                <li>
                  <Link href="/booking" className="hover:text-white transition-colors">
                    Book Now
                  </Link>
                </li>
                <li>
                  <Link href="/consultation" className="hover:text-white transition-colors">
                    Book Consultation
                  </Link>
                </li>
                <li>
                  <Link href="/admin/login" className="hover:text-white transition-colors">
                    Admin Login
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button onClick={handlePhoneCall} className="hover:text-white transition-colors text-left">
                    (323) 471-8770
                  </button>
                </li>
                <li>Los Angeles, CA</li>
                <li>Mon-Sat: 9AM-7PM</li>
                <li>Sun: 10AM-5PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 F&G Luxury Hair. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
