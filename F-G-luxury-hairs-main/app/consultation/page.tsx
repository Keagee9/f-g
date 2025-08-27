"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, CreditCard, Check, Video, Phone, Users } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function ConsultationPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedConsultationType, setSelectedConsultationType] = useState("")
  const [selectedMethod, setSelectedMethod] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [bookingStatus, setBookingStatus] = useState<string | null>(null)
  const router = useRouter()

  const consultationTypes = [
    {
      id: "color-consultation",
      name: "Color Consultation",
      price: 25,
      duration: "30 minutes",
      description: "Color palette review, skin tone analysis, and custom color planning",
      icon: "🎨",
      requiredFor: ["Custom colors", "Ombré effects", "Fashion colors", "Color matching"],
    },
    {
      id: "hair-scalp-assessment",
      name: "Hair & Scalp Assessment",
      price: 30,
      duration: "45 minutes",
      description: "Comprehensive hair density and scalp health evaluation",
      icon: "🔬",
      requiredFor: ["Human hair upgrades", "Intensive treatments", "Scalp conditions"],
    },
    {
      id: "style-planning",
      name: "Style Planning Session",
      price: 35,
      duration: "60 minutes",
      description: "Detailed planning for complex styles and custom designs",
      icon: "✨",
      requiredFor: ["Custom cuts", "Special events", "Multi-service appointments"],
    },
    {
      id: "maintenance-review",
      name: "Maintenance & Touch-up Review",
      price: 20,
      duration: "30 minutes",
      description: "Assessment of existing styles and maintenance planning",
      icon: "🔄",
      requiredFor: ["Touch-ups", "Style transitions", "Maintenance scheduling"],
    },
  ]

  const consultationMethods = [
    {
      id: "in-person",
      name: "In-Person",
      description: "Best for hair/scalp assessment and color matching",
      icon: Users,
      benefits: ["Physical hair examination", "Accurate color matching", "Hands-on assessment"],
    },
    {
      id: "video-call",
      name: "Video Call",
      description: "Best for style planning and general discussions",
      icon: Video,
      benefits: ["Convenient from home", "Visual style references", "Screen sharing"],
    },
    {
      id: "phone-call",
      name: "Phone Call",
      description: "Best for maintenance planning and quick questions",
      icon: Phone,
      benefits: ["Quick and efficient", "Schedule flexibility", "Cost-effective"],
    },
  ]

  const serviceInterests = [
    "Box Braids",
    "Knotless Braids",
    "Butterfly Locs",
    "Bob Braids",
    "Bohemian Braids",
    "Wig Install",
    "Color Services",
    "Length Extensions",
    "Maintenance/Touch-ups",
    "Special Event Styling",
  ]

  const timeSlots = [
    "9:00 AM",
    "9:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
    "5:00 PM",
    "5:30 PM",
  ]

  const steps = [
    { number: 1, title: "Consultation Type", icon: User },
    { number: 2, title: "Method & Date", icon: Calendar },
    { number: 3, title: "Your Information", icon: User },
    { number: 4, title: "Payment", icon: CreditCard },
  ]

  const handleCompleteBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("Consultation booked!")
    setBookingStatus("Your consultation has been successfully booked! A confirmation email will be sent shortly.")
    setTimeout(() => {
      router.push("/")
    }, 3000)
  }

  const handleServiceToggle = (service: string) => {
    setSelectedServices((prev) => (prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]))
  }

  const getSelectedConsultation = () => {
    return consultationTypes.find((type) => type.id === selectedConsultationType)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="bg-white shadow-sm border-b dark:bg-gray-800 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">F&G</span>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
                F&G Luxury Hair
              </h1>
            </Link>
            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Book Consultation</Badge>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full border-2 ${
                    currentStep >= step.number
                      ? "bg-blue-500 border-blue-500 text-white"
                      : "border-gray-300 text-gray-400"
                  }`}
                >
                  {currentStep > step.number ? <Check className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
                </div>
                <div className="ml-3 hidden sm:block">
                  <p
                    className={`text-sm font-medium ${currentStep >= step.number ? "text-blue-600" : "text-gray-400"}`}
                  >
                    Step {step.number}
                  </p>
                  <p className={`text-sm ${currentStep >= step.number ? "text-gray-900" : "text-gray-400"}`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-8 sm:w-16 h-0.5 mx-2 sm:mx-4 ${currentStep > step.number ? "bg-blue-500" : "bg-gray-300"}`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Consultation Type */}
        {currentStep === 1 && (
          <Card className="border-0 shadow-xl dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-gray-900 dark:text-gray-50">
                Choose Your Consultation Type
              </CardTitle>
              <p className="text-center text-gray-600 dark:text-gray-400 mt-2">
                Professional consultations to ensure the best results for your hair services
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {consultationTypes.map((consultation) => (
                  <div
                    key={consultation.id}
                    className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedConsultationType === consultation.id
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-950 dark:border-blue-800"
                        : "border-gray-200 hover:border-blue-300 dark:hover:border-blue-600 dark:bg-gray-700"
                    }`}
                    onClick={() => setSelectedConsultationType(consultation.id)}
                  >
                    <div className="flex items-start space-x-4">
                      <span className="text-3xl">{consultation.icon}</span>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50">{consultation.name}</h3>
                          <span className="text-xl font-bold text-blue-600">${consultation.price}</span>
                        </div>
                        <div className="flex items-center text-gray-500 dark:text-gray-400 mb-3">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-sm">{consultation.duration}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{consultation.description}</p>
                        <div>
                          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Required for:</p>
                          <div className="flex flex-wrap gap-1">
                            {consultation.requiredFor.map((item, index) => (
                              <span
                                key={index}
                                className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
                <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">💡 Consultation Credit</h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Your consultation fee will be credited toward your service appointment when booked within 30 days.
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <Button
                  onClick={() => setCurrentStep(2)}
                  disabled={!selectedConsultationType}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8"
                >
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Method & Date */}
        {currentStep === 2 && (
          <Card className="border-0 shadow-xl dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-gray-900 dark:text-gray-50">
                Choose Method & Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {/* Consultation Method */}
                <div>
                  <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-50">Consultation Method</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {consultationMethods.map((method) => (
                      <div
                        key={method.id}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedMethod === method.id
                            ? "border-blue-500 bg-blue-50 dark:bg-blue-950 dark:border-blue-800"
                            : "border-gray-200 hover:border-blue-300 dark:hover:border-blue-600 dark:bg-gray-700"
                        }`}
                        onClick={() => setSelectedMethod(method.id)}
                      >
                        <div className="text-center">
                          <method.icon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                          <h4 className="font-medium text-gray-900 dark:text-gray-50 mb-2">{method.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{method.description}</p>
                          <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                            {method.benefits.map((benefit, index) => (
                              <li key={index}>• {benefit}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Method-specific instructions */}
                {selectedMethod && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    {selectedMethod === "video-call" && (
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-gray-50 mb-2">📹 Video Call Instructions</h4>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                          <li>• Ensure good lighting and stable internet connection</li>
                          <li>• Have reference photos ready to share</li>
                          <li>• We'll send you a Zoom link 24 hours before your appointment</li>
                        </ul>
                      </div>
                    )}
                    {selectedMethod === "phone-call" && (
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-gray-50 mb-2">📞 Phone Call Instructions</h4>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                          <li>• We'll call you at your scheduled time</li>
                          <li>• Have your questions and concerns written down</li>
                          <li>• Email any reference photos to us beforehand</li>
                        </ul>
                      </div>
                    )}
                    {selectedMethod === "in-person" && (
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-gray-50 mb-2">👥 In-Person Instructions</h4>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                          <li>• Come with clean, detangled hair</li>
                          <li>• Bring any hair products you currently use</li>
                          <li>• Arrive 5 minutes early for your appointment</li>
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Date Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-50">Select Date</h3>
                    <div className="mb-2 text-sm text-gray-600 dark:text-gray-300">
                      <p>Available: Monday - Saturday</p>
                      <p className="text-red-600">Closed: Sunday</p>
                    </div>
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      <div className="text-center text-xs font-medium text-gray-500 p-2 dark:text-gray-400">Sun</div>
                      <div className="text-center text-xs font-medium text-gray-500 p-2 dark:text-gray-400">Mon</div>
                      <div className="text-center text-xs font-medium text-gray-500 p-2 dark:text-gray-400">Tue</div>
                      <div className="text-center text-xs font-medium text-gray-500 p-2 dark:text-gray-400">Wed</div>
                      <div className="text-center text-xs font-medium text-gray-500 p-2 dark:text-gray-400">Thu</div>
                      <div className="text-center text-xs font-medium text-gray-500 p-2 dark:text-gray-400">Fri</div>
                      <div className="text-center text-xs font-medium text-gray-500 p-2 dark:text-gray-400">Sat</div>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {[...Array(30)].map((_, i) => {
                        const date = new Date(2024, 0, i + 1)
                        const dayOfWeek = date.getDay()
                        const isClosedDay = dayOfWeek === 0 // Sunday

                        return (
                          <button
                            key={i}
                            disabled={isClosedDay}
                            className={`p-2 text-sm rounded ${
                              isClosedDay
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500"
                                : selectedDate === `2024-01-${i + 1}`
                                  ? "bg-blue-500 text-white"
                                  : "hover:bg-blue-100 dark:hover:bg-blue-900 border border-gray-200 dark:border-gray-600 dark:text-gray-50"
                            }`}
                            onClick={() => !isClosedDay && setSelectedDate(`2024-01-${i + 1}`)}
                          >
                            {i + 1}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-50">Select Time</h3>
                    <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          className={`p-2 text-sm rounded border ${
                            selectedTime === time
                              ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-200"
                              : "border-gray-200 hover:border-blue-300 dark:hover:border-blue-600 dark:bg-gray-700 dark:text-gray-50"
                          }`}
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Service Interests */}
                <div>
                  <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-50">
                    Services You're Interested In (Optional)
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    Help us prepare for your consultation by selecting services you're considering.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {serviceInterests.map((service) => (
                      <label key={service} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedServices.includes(service)}
                          onChange={() => handleServiceToggle(service)}
                          className="w-4 h-4 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-between">
                <Button variant="outline" onClick={() => setCurrentStep(1)} className="px-8">
                  Back
                </Button>
                <Button
                  onClick={() => setCurrentStep(3)}
                  disabled={!selectedMethod || !selectedDate || !selectedTime}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8"
                >
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Your Information */}
        {currentStep === 3 && (
          <Card className="border-0 shadow-xl dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-gray-900 dark:text-gray-50">Your Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                    Current Hair Condition & Concerns
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your current hair condition, any previous treatments, and specific concerns you'd like to discuss..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                    Goals & Desired Outcome
                  </label>
                  <textarea
                    rows={3}
                    placeholder="What are you hoping to achieve? Any specific styles or looks you have in mind?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                  ></textarea>
                </div>
              </form>
              <div className="mt-8 flex justify-between">
                <Button variant="outline" onClick={() => setCurrentStep(2)} className="px-8">
                  Back
                </Button>
                <Button
                  onClick={() => setCurrentStep(4)}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8"
                >
                  Continue to Payment
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Payment */}
        {currentStep === 4 && (
          <Card className="border-0 shadow-xl dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-gray-900 dark:text-gray-50">
                Payment & Confirmation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCompleteBooking} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-50">Consultation Summary</h3>
                    <div className="bg-gray-50 p-6 rounded-lg space-y-3 dark:bg-gray-700">
                      <div className="flex justify-between">
                        <span className="text-gray-700 dark:text-gray-300">Type:</span>
                        <span className="font-medium text-gray-900 dark:text-gray-50">
                          {getSelectedConsultation()?.name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700 dark:text-gray-300">Method:</span>
                        <span className="font-medium text-gray-900 dark:text-gray-50 capitalize">
                          {selectedMethod?.replace("-", " ")}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700 dark:text-gray-300">Date:</span>
                        <span className="font-medium text-gray-900 dark:text-gray-50">{selectedDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700 dark:text-gray-300">Time:</span>
                        <span className="font-medium text-gray-900 dark:text-gray-50">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700 dark:text-gray-300">Duration:</span>
                        <span className="font-medium text-gray-900 dark:text-gray-50">
                          {getSelectedConsultation()?.duration}
                        </span>
                      </div>
                      {selectedServices.length > 0 && (
                        <div className="border-t pt-3 dark:border-gray-600">
                          <div className="flex justify-between mb-2">
                            <span className="text-gray-700 dark:text-gray-300">Services of Interest:</span>
                            <span className="font-medium text-gray-900 dark:text-gray-50">
                              {selectedServices.length} selected
                            </span>
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{selectedServices.join(", ")}</div>
                        </div>
                      )}
                      <div className="border-t pt-3 flex justify-between text-lg font-bold dark:border-gray-600">
                        <span className="text-gray-900 dark:text-gray-50">Total:</span>
                        <span className="text-blue-600">${getSelectedConsultation()?.price}</span>
                      </div>
                      <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                        <p className="text-xs text-blue-800 dark:text-blue-200">
                          💡 This fee will be credited toward your service when booked within 30 days.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-50">Payment Information</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                          Card Number
                        </label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">CVV</label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {bookingStatus && (
                  <p className="mt-4 text-center text-lg font-semibold text-blue-600 dark:text-blue-400">
                    {bookingStatus}
                  </p>
                )}
                <div className="mt-8 flex justify-between">
                  <Button variant="outline" onClick={() => setCurrentStep(3)} className="px-8">
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8"
                  >
                    Complete Booking
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
