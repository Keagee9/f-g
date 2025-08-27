"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, User, Phone, Mail, CheckCircle, XCircle, AlertCircle, Plus, Search, Eye } from "lucide-react"

interface Appointment {
  id: string
  clientName: string
  clientEmail: string
  clientPhone: string
  service: string
  date: string
  time: string
  duration: string
  price: string
  status: "pending" | "confirmed" | "completed" | "cancelled" | "no-show"
  notes?: string
  createdAt: string
}

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)

  // Form states
  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  })

  // Mock data - in a real app, this would come from your database
  useEffect(() => {
    const mockAppointments: Appointment[] = [
      {
        id: "1",
        clientName: "Sarah Johnson",
        clientEmail: "sarah.j@email.com",
        clientPhone: "(555) 123-4567",
        service: "Knotless Braids",
        date: "2024-01-15",
        time: "10:00 AM",
        duration: "5 hours",
        price: "$230",
        status: "confirmed",
        notes: "Client prefers medium size braids",
        createdAt: "2024-01-10",
      },
      {
        id: "2",
        clientName: "Maria Rodriguez",
        clientEmail: "maria.r@email.com",
        clientPhone: "(555) 234-5678",
        service: "Box Braids",
        date: "2024-01-16",
        time: "2:00 PM",
        duration: "3.5 hours",
        price: "$180",
        status: "pending",
        notes: "First time client",
        createdAt: "2024-01-12",
      },
      {
        id: "3",
        clientName: "Jennifer Chen",
        clientEmail: "jen.chen@email.com",
        clientPhone: "(555) 345-6789",
        service: "Goddess Braids",
        date: "2024-01-14",
        time: "11:00 AM",
        duration: "4.5 hours",
        price: "$210",
        status: "completed",
        notes: "Regular client, loves the style",
        createdAt: "2024-01-08",
      },
      {
        id: "4",
        clientName: "Ashley Williams",
        clientEmail: "ashley.w@email.com",
        clientPhone: "(555) 456-7890",
        service: "Butterfly Locs",
        date: "2024-01-17",
        time: "9:00 AM",
        duration: "4.5 hours",
        price: "$220",
        status: "confirmed",
        createdAt: "2024-01-13",
      },
      {
        id: "5",
        clientName: "Tanya Brown",
        clientEmail: "tanya.b@email.com",
        clientPhone: "(555) 567-8901",
        service: "Touch up",
        date: "2024-01-13",
        time: "3:00 PM",
        duration: "1.5 hours",
        price: "$70",
        status: "no-show",
        notes: "Did not show up for appointment",
        createdAt: "2024-01-10",
      },
    ]
    setAppointments(mockAppointments)
    setFilteredAppointments(mockAppointments)
  }, [])

  // Filter appointments based on search and filters
  useEffect(() => {
    let filtered = appointments

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (apt) =>
          apt.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          apt.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
          apt.service.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((apt) => apt.status === statusFilter)
    }

    // Date filter
    if (dateFilter !== "all") {
      const today = new Date()
      const appointmentDate = new Date()

      switch (dateFilter) {
        case "today":
          filtered = filtered.filter((apt) => {
            const aptDate = new Date(apt.date)
            return aptDate.toDateString() === today.toDateString()
          })
          break
        case "week":
          const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
          filtered = filtered.filter((apt) => {
            const aptDate = new Date(apt.date)
            return aptDate >= today && aptDate <= weekFromNow
          })
          break
        case "month":
          filtered = filtered.filter((apt) => {
            const aptDate = new Date(apt.date)
            return aptDate.getMonth() === today.getMonth() && aptDate.getFullYear() === today.getFullYear()
          })
          break
      }
    }

    setFilteredAppointments(filtered)
  }, [appointments, searchTerm, statusFilter, dateFilter])

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200", icon: AlertCircle },
      confirmed: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", icon: CheckCircle },
      completed: { color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", icon: CheckCircle },
      cancelled: { color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", icon: XCircle },
      "no-show": { color: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200", icon: XCircle },
    }

    const config = statusConfig[status as keyof typeof statusConfig]
    const Icon = config.icon

    return (
      <Badge className={`${config.color} flex items-center gap-1`}>
        <Icon className="w-3 h-3" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const updateAppointmentStatus = (id: string, newStatus: string) => {
    setAppointments((prev) => prev.map((apt) => (apt.id === id ? { ...apt, status: newStatus as any } : apt)))
  }

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault()
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      clientName: formData.clientName,
      clientEmail: formData.clientEmail,
      clientPhone: formData.clientPhone,
      service: formData.service,
      date: formData.date,
      time: formData.time,
      duration: "3 hours", // Default duration
      price: "$200", // Default price
      status: "pending",
      notes: formData.notes,
      createdAt: new Date().toISOString().split("T")[0],
    }

    setAppointments((prev) => [newAppointment, ...prev])
    setFormData({
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      service: "",
      date: "",
      time: "",
      notes: "",
    })
    setShowAddForm(false)
  }

  const services = [
    "Box Braids",
    "Knotless Braids",
    "Goddess Braids",
    "Butterfly Locs",
    "Crochet Braids",
    "Senegalese Twist",
    "Fulani Braid",
    "Lemonade Braids",
    "Bohemian Braids",
    "Bob Braids",
    "Wig Install",
    "Touch up",
    "Take Down",
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Appointments Management</h2>
          <p className="text-gray-600 dark:text-gray-300">Manage client bookings and appointments</p>
        </div>
        <Button
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Appointment
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Appointments</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-50">{appointments.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Confirmed</p>
                <p className="text-3xl font-bold text-blue-600">
                  {appointments.filter((apt) => apt.status === "confirmed").length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {appointments.filter((apt) => apt.status === "pending").length}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">This Month</p>
                <p className="text-3xl font-bold text-green-600">
                  {
                    appointments.filter((apt) => {
                      const aptDate = new Date(apt.date)
                      const today = new Date()
                      return aptDate.getMonth() === today.getMonth() && aptDate.getFullYear() === today.getFullYear()
                    }).length
                  }
                </p>
              </div>
              <Clock className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by client name, email, or service..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48 dark:bg-gray-700 dark:border-gray-600">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="no-show">No Show</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-full md:w-48 dark:bg-gray-700 dark:border-gray-600">
                <SelectValue placeholder="Filter by date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Dates</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Appointments Table */}
      <Card className="shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-50">
            Appointments ({filteredAppointments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-600 dark:text-gray-300">Client</TableHead>
                  <TableHead className="text-gray-600 dark:text-gray-300">Service</TableHead>
                  <TableHead className="text-gray-600 dark:text-gray-300">Date & Time</TableHead>
                  <TableHead className="text-gray-600 dark:text-gray-300">Duration</TableHead>
                  <TableHead className="text-gray-600 dark:text-gray-300">Price</TableHead>
                  <TableHead className="text-gray-600 dark:text-gray-300">Status</TableHead>
                  <TableHead className="text-gray-600 dark:text-gray-300 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAppointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-50">{appointment.clientName}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                          <Mail className="w-3 h-3" />
                          <span>{appointment.clientEmail}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                          <Phone className="w-3 h-3" />
                          <span>{appointment.clientPhone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-gray-900 dark:text-gray-50">{appointment.service}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Calendar className="w-4 h-4" />
                        <span>{appointment.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Clock className="w-4 h-4" />
                        <span>{appointment.time}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-700 dark:text-gray-300">{appointment.duration}</TableCell>
                    <TableCell className="font-semibold text-orange-600">{appointment.price}</TableCell>
                    <TableCell>{getStatusBadge(appointment.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Select
                          value={appointment.status}
                          onValueChange={(value) => updateAppointmentStatus(appointment.id, value)}
                        >
                          <SelectTrigger className="w-32 h-8 text-xs dark:bg-gray-700 dark:border-gray-600">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                            <SelectItem value="no-show">No Show</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedAppointment(appointment)}
                          className="text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Appointment Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl shadow-xl dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900 dark:text-gray-50">Add New Appointment</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddAppointment} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="clientName" className="dark:text-gray-300">
                      Client Name
                    </Label>
                    <Input
                      id="clientName"
                      value={formData.clientName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, clientName: e.target.value }))}
                      className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientEmail" className="dark:text-gray-300">
                      Email
                    </Label>
                    <Input
                      id="clientEmail"
                      type="email"
                      value={formData.clientEmail}
                      onChange={(e) => setFormData((prev) => ({ ...prev, clientEmail: e.target.value }))}
                      className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="clientPhone" className="dark:text-gray-300">
                      Phone
                    </Label>
                    <Input
                      id="clientPhone"
                      value={formData.clientPhone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, clientPhone: e.target.value }))}
                      className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="service" className="dark:text-gray-300">
                      Service
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, service: value }))}
                    >
                      <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className="dark:text-gray-300">
                      Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                      className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className="dark:text-gray-300">
                      Time
                    </Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
                      className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="notes" className="dark:text-gray-300">
                    Notes (Optional)
                  </Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                    className="focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50"
                    rows={3}
                  />
                </div>
                <div className="flex justify-end gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAddForm(false)}
                    className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                  >
                    Add Appointment
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-lg shadow-xl dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900 dark:text-gray-50">Appointment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-50 mb-2">Client Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700 dark:text-gray-300">{selectedAppointment.clientName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700 dark:text-gray-300">{selectedAppointment.clientEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700 dark:text-gray-300">{selectedAppointment.clientPhone}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-50 mb-2">Appointment Details</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-medium">Service:</span> {selectedAppointment.service}
                  </p>
                  <p>
                    <span className="font-medium">Date:</span> {selectedAppointment.date}
                  </p>
                  <p>
                    <span className="font-medium">Time:</span> {selectedAppointment.time}
                  </p>
                  <p>
                    <span className="font-medium">Duration:</span> {selectedAppointment.duration}
                  </p>
                  <p>
                    <span className="font-medium">Price:</span> {selectedAppointment.price}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Status:</span>
                    {getStatusBadge(selectedAppointment.status)}
                  </div>
                </div>
              </div>

              {selectedAppointment.notes && (
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-50 mb-2">Notes</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-3 rounded">
                    {selectedAppointment.notes}
                  </p>
                </div>
              )}

              <div className="flex justify-end">
                <Button
                  onClick={() => setSelectedAppointment(null)}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                >
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
