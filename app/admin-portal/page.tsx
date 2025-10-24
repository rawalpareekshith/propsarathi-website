"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Building2,
  Users,
  UserPlus,
  LogOut,
  Shield,
  TrendingUp,
  CheckCircle,
  XCircle,
  Trash2,
  Eye,
  FileText,
  Clock,
  AlertCircle,
  Settings,
  Database,
} from "lucide-react"

// Mock data
const initialPartners = [
  {
    id: 1,
    name: "Rahul Mehta",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    status: "active",
    leadsGenerated: 45,
    conversionRate: 12.5,
    joinedDate: "2024-01-15",
  },
  {
    id: 2,
    name: "Priya Kapoor",
    email: "priya@example.com",
    phone: "+971 50 123 4567",
    status: "active",
    leadsGenerated: 32,
    conversionRate: 15.2,
    joinedDate: "2024-02-20",
  },
  {
    id: 3,
    name: "Amit Shah",
    email: "amit@example.com",
    phone: "+91 87654 32109",
    status: "pending",
    leadsGenerated: 0,
    conversionRate: 0,
    joinedDate: "2024-10-15",
  },
]

const initialRMs = [
  {
    id: 1,
    name: "Rajesh Kumar",
    email: "rajesh@propsarathi.com",
    phone: "+91 99999 11111",
    status: "active",
    leadsHandling: 28,
    conversionRate: 18.5,
    joinedDate: "2023-06-10",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@propsarathi.com",
    phone: "+91 88888 22222",
    status: "active",
    leadsHandling: 35,
    conversionRate: 22.1,
    joinedDate: "2023-08-15",
  },
  {
    id: 3,
    name: "Amit Patel",
    email: "amit@propsarathi.com",
    phone: "+91 77777 33333",
    status: "inactive",
    leadsHandling: 0,
    conversionRate: 0,
    joinedDate: "2023-05-20",
  },
]

const initialLeads = [
  {
    id: 1,
    clientName: "Suresh Reddy",
    clientEmail: "suresh@example.com",
    clientPhone: "+91 98765 11111",
    partnerId: 1,
    partnerName: "Rahul Mehta",
    rmId: 1,
    rmName: "Rajesh Kumar",
    budget: "$500K - $750K",
    city: "Bangalore",
    propertyType: "Apartment",
    stage: "Qualified",
    createdDate: "2024-10-10",
  },
  {
    id: 2,
    clientName: "Neha Gupta",
    clientEmail: "neha@example.com",
    clientPhone: "+971 50 999 8888",
    partnerId: 1,
    partnerName: "Rahul Mehta",
    rmId: 2,
    rmName: "Priya Sharma",
    budget: "$1M - $2M",
    city: "Dubai",
    propertyType: "Villa",
    stage: "Negotiation",
    createdDate: "2024-10-12",
  },
  {
    id: 3,
    clientName: "Vikram Singh",
    clientEmail: "vikram@example.com",
    clientPhone: "+91 87654 22222",
    partnerId: 2,
    partnerName: "Priya Kapoor",
    rmId: 1,
    rmName: "Rajesh Kumar",
    budget: "$300K - $500K",
    city: "Bangalore",
    propertyType: "Villa",
    stage: "New Lead",
    createdDate: "2024-10-14",
  },
]

export default function AdminPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const [partners, setPartners] = useState(initialPartners)
  const [rms, setRMs] = useState(initialRMs)
  const [leads, setLeads] = useState(initialLeads)

  const [selectedPartner, setSelectedPartner] = useState<(typeof initialPartners)[0] | null>(null)
  const [selectedRM, setSelectedRM] = useState<(typeof initialRMs)[0] | null>(null)

  const [showAddPartnerDialog, setShowAddPartnerDialog] = useState(false)
  const [showAddRMDialog, setShowAddRMDialog] = useState(false)

  const [googleSheetsConfig, setGoogleSheetsConfig] = useState({
    websiteFormsWebhook: "",
    partnerWebhook: "",
    rmWebhook: "",
    adminPassword: "",
  })
  const [isGoogleSheetsConfigured, setIsGoogleSheetsConfigured] = useState(false)
  const [isSavingConfig, setIsSavingConfig] = useState(false)

  useEffect(() => {
    if (isLoggedIn) {
      fetchWebhookConfig()
    }
  }, [isLoggedIn])

  const fetchWebhookConfig = async () => {
    try {
      const response = await fetch("/api/admin/webhooks")
      const data = await response.json()
      if (data.success && data.config) {
        setIsGoogleSheetsConfigured(data.config.websiteFormsWebhook === "CONFIGURED")
      }
    } catch (error) {
      console.error("[v0] Error fetching webhook config:", error)
    }
  }

  const handleSaveGoogleSheetsConfig = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!googleSheetsConfig.adminPassword) {
      alert("Please enter admin password")
      return
    }

    setIsSavingConfig(true)

    try {
      const response = await fetch("/api/admin/webhooks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(googleSheetsConfig),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        alert(data.message)
        setIsGoogleSheetsConfigured(true)
        setGoogleSheetsConfig({ ...googleSheetsConfig, adminPassword: "" })
      } else {
        alert(data.error || "Failed to save configuration")
      }
    } catch (error) {
      console.error("[v0] Error saving webhook config:", error)
      alert("Failed to save configuration")
    } finally {
      setIsSavingConfig(false)
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === "Admin" && password === "Admin123") {
      setIsLoggedIn(true)
    } else {
      alert("Invalid credentials. Use Admin / Admin123")
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsername("")
    setPassword("")
  }

  const handleApprovePartner = (id: number) => {
    setPartners(partners.map((p) => (p.id === id ? { ...p, status: "active" } : p)))
  }

  const handleDeactivatePartner = (id: number) => {
    setPartners(partners.map((p) => (p.id === id ? { ...p, status: "inactive" } : p)))
  }

  const handleDeletePartner = (id: number) => {
    if (confirm("Are you sure you want to delete this partner?")) {
      setPartners(partners.filter((p) => p.id !== id))
    }
  }

  const handleApproveRM = (id: number) => {
    setRMs(rms.map((rm) => (rm.id === id ? { ...rm, status: "active" } : rm)))
  }

  const handleDeactivateRM = (id: number) => {
    setRMs(rms.map((rm) => (rm.id === id ? { ...rm, status: "inactive" } : rm)))
  }

  const handleDeleteRM = (id: number) => {
    if (confirm("Are you sure you want to delete this RM?")) {
      setRMs(rms.filter((rm) => rm.id !== id))
    }
  }

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "New Lead":
        return "bg-blue-100 text-blue-700"
      case "Qualified":
        return "bg-purple-100 text-purple-700"
      case "Negotiation":
        return "bg-amber-100 text-amber-700"
      case "Closed":
        return "bg-emerald-100 text-emerald-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-white p-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-purple-100 rounded-full">
                <Shield className="h-8 w-8 text-[#4A2B7C]" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">Admin Portal</CardTitle>
            <CardDescription>Manage partners, RMs, and leads</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-username">Admin Username</Label>
                <Input
                  id="admin-username"
                  type="text"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password">Password</Label>
                <Input
                  id="admin-password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-[#4A2B7C] hover:bg-[#3a2260]">
                Login as Admin
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-[#4A2B7C]" />
            <div>
              <h1 className="text-xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Manage PropSarathi Platform</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout} className="border-gray-300 bg-transparent">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Partners</CardTitle>
              <Users className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{partners.length}</div>
              <p className="text-xs text-gray-600 mt-1">
                {partners.filter((p) => p.status === "active").length} active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total RMs</CardTitle>
              <Building2 className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rms.length}</div>
              <p className="text-xs text-gray-600 mt-1">{rms.filter((rm) => rm.status === "active").length} active</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Leads</CardTitle>
              <FileText className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leads.length}</div>
              <p className="text-xs text-gray-600 mt-1">Across all partners</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Avg Conversion</CardTitle>
              <TrendingUp className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">16.2%</div>
              <p className="text-xs text-gray-600 mt-1">+3.1% from last month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="partners" className="space-y-6">
          <TabsList className="bg-white border">
            <TabsTrigger value="partners">Partners Management</TabsTrigger>
            <TabsTrigger value="rms">RM Management</TabsTrigger>
            <TabsTrigger value="leads">Leads Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance Analytics</TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Partners Management Tab */}
          <TabsContent value="partners" className="space-y-4">
            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Partners Management</CardTitle>
                  <CardDescription>Add, approve, or deactivate partners</CardDescription>
                </div>
                <Dialog open={showAddPartnerDialog} onOpenChange={setShowAddPartnerDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-[#4A2B7C] hover:bg-[#3a2260]">
                      <UserPlus className="h-4 w-4 mr-2" />
                      Add Partner
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Partner</DialogTitle>
                      <DialogDescription>Enter partner details to add them to the system</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input placeholder="Enter full name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Email</Label>
                        <Input type="email" placeholder="partner@example.com" />
                      </div>
                      <div className="space-y-2">
                        <Label>Phone</Label>
                        <Input placeholder="+91 XXXXX XXXXX" />
                      </div>
                      <Button className="w-full bg-[#4A2B7C] hover:bg-[#3a2260]">Add Partner</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-sm">Name</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Email</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Phone</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Leads</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Conversion</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {partners.map((partner) => (
                        <tr key={partner.id} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm font-medium">{partner.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{partner.email}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{partner.phone}</td>
                          <td className="py-3 px-4 text-sm">{partner.leadsGenerated}</td>
                          <td className="py-3 px-4 text-sm">{partner.conversionRate}%</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                partner.status === "active"
                                  ? "bg-secondary/10 text-secondary"
                                  : partner.status === "pending"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {partner.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              {partner.status === "pending" && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleApprovePartner(partner.id)}
                                  className="h-8 w-8 p-0"
                                >
                                  <CheckCircle className="h-4 w-4 text-secondary" />
                                </Button>
                              )}
                              {partner.status === "active" && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleDeactivatePartner(partner.id)}
                                  className="h-8 w-8 p-0"
                                >
                                  <XCircle className="h-4 w-4 text-amber-600" />
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setSelectedPartner(partner)}
                                className="h-8 w-8 p-0"
                              >
                                <Eye className="h-4 w-4 text-primary" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeletePartner(partner.id)}
                                className="h-8 w-8 p-0"
                              >
                                <Trash2 className="h-4 w-4 text-red-600" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* RM Management Tab */}
          <TabsContent value="rms" className="space-y-4">
            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>RM Management</CardTitle>
                  <CardDescription>Add, approve, or deactivate relationship managers</CardDescription>
                </div>
                <Dialog open={showAddRMDialog} onOpenChange={setShowAddRMDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-[#4A2B7C] hover:bg-[#3a2260]">
                      <UserPlus className="h-4 w-4 mr-2" />
                      Add RM
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New RM</DialogTitle>
                      <DialogDescription>Enter RM details to add them to the system</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input placeholder="Enter full name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Email</Label>
                        <Input type="email" placeholder="rm@propsarathi.com" />
                      </div>
                      <div className="space-y-2">
                        <Label>Phone</Label>
                        <Input placeholder="+91 XXXXX XXXXX" />
                      </div>
                      <Button className="w-full bg-[#4A2B7C] hover:bg-[#3a2260]">Add RM</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-sm">Name</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Email</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Phone</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Leads Handling</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Conversion</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rms.map((rm) => (
                        <tr key={rm.id} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm font-medium">{rm.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{rm.email}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{rm.phone}</td>
                          <td className="py-3 px-4 text-sm">{rm.leadsHandling}</td>
                          <td className="py-3 px-4 text-sm">{rm.conversionRate}%</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                rm.status === "active" ? "bg-secondary/10 text-secondary" : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {rm.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              {rm.status === "inactive" && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleApproveRM(rm.id)}
                                  className="h-8 w-8 p-0"
                                >
                                  <CheckCircle className="h-4 w-4 text-secondary" />
                                </Button>
                              )}
                              {rm.status === "active" && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleDeactivateRM(rm.id)}
                                  className="h-8 w-8 p-0"
                                >
                                  <XCircle className="h-4 w-4 text-amber-600" />
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setSelectedRM(rm)}
                                className="h-8 w-8 p-0"
                              >
                                <Eye className="h-4 w-4 text-primary" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteRM(rm.id)}
                                className="h-8 w-8 p-0"
                              >
                                <Trash2 className="h-4 w-4 text-red-600" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leads Overview Tab */}
          <TabsContent value="leads" className="space-y-4">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>All Leads Overview</CardTitle>
                <CardDescription>View all leads from partners and their handling status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-sm">Client Name</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Contact</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Partner</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Assigned RM</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Budget</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">City</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Stage</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr key={lead.id} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm font-medium">{lead.clientName}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            <div>{lead.clientEmail}</div>
                            <div className="text-xs">{lead.clientPhone}</div>
                          </td>
                          <td className="py-3 px-4 text-sm">{lead.partnerName}</td>
                          <td className="py-3 px-4 text-sm">{lead.rmName}</td>
                          <td className="py-3 px-4 text-sm">{lead.budget}</td>
                          <td className="py-3 px-4 text-sm">{lead.city}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStageColor(lead.stage)}`}
                            >
                              {lead.stage}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{lead.createdDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Analytics Tab */}
          <TabsContent value="performance" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Partner Performance */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Partner Performance</CardTitle>
                  <CardDescription>Top performing partners by leads generated</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {partners
                      .sort((a, b) => b.leadsGenerated - a.leadsGenerated)
                      .slice(0, 5)
                      .map((partner, index) => (
                        <div key={partner.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-8 h-8 bg-secondary/10 rounded-full text-secondary font-bold text-sm">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{partner.name}</p>
                              <p className="text-xs text-gray-600">{partner.email}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-sm">{partner.leadsGenerated} leads</p>
                            <p className="text-xs text-gray-600">{partner.conversionRate}% conversion</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* RM Performance */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>RM Performance</CardTitle>
                  <CardDescription>Top performing RMs by conversion rate</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {rms
                      .filter((rm) => rm.status === "active")
                      .sort((a, b) => b.conversionRate - a.conversionRate)
                      .map((rm, index) => (
                        <div key={rm.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-8 h-8 bg-secondary/10 rounded-full text-secondary font-bold text-sm">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{rm.name}</p>
                              <p className="text-xs text-gray-600">{rm.email}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-sm">{rm.conversionRate}% conversion</p>
                            <p className="text-xs text-gray-600">{rm.leadsHandling} leads handling</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Lead Funnel Overview */}
              <Card className="bg-white lg:col-span-2">
                <CardHeader>
                  <CardTitle>Lead Funnel Overview</CardTitle>
                  <CardDescription>Distribution of leads across different stages</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <p className="text-sm font-medium text-primary">New Leads</p>
                      </div>
                      <p className="text-2xl font-bold text-primary">
                        {leads.filter((l) => l.stage === "New Lead").length}
                      </p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-purple-600" />
                        <p className="text-sm font-medium text-purple-900">Qualified</p>
                      </div>
                      <p className="text-2xl font-bold text-purple-700">
                        {leads.filter((l) => l.stage === "Qualified").length}
                      </p>
                    </div>
                    <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="h-4 w-4 text-amber-600" />
                        <p className="text-sm font-medium text-amber-900">Negotiation</p>
                      </div>
                      <p className="text-2xl font-bold text-amber-700">
                        {leads.filter((l) => l.stage === "Negotiation").length}
                      </p>
                    </div>
                    <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-secondary" />
                        <p className="text-sm font-medium text-secondary">Closed</p>
                      </div>
                      <p className="text-2xl font-bold text-secondary">
                        {leads.filter((l) => l.stage === "Closed").length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card className="bg-white">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Database className="h-6 w-6 text-[#4A2B7C]" />
                  <div>
                    <CardTitle>Google Sheets Webhook Integration</CardTitle>
                    <CardDescription>
                      Configure Google Apps Script webhook URLs to save form data directly to Google Sheets
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isGoogleSheetsConfigured && (
                  <div className="mb-6 p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                    <div className="flex items-center gap-2 text-secondary">
                      <CheckCircle className="h-5 w-5" />
                      <p className="font-medium">Google Sheets webhook is configured and active</p>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      All form submissions are being saved to your Google Sheets in real-time.
                    </p>
                  </div>
                )}

                <div className="mb-6 space-y-4">
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-[#4A2B7C] mb-4 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5" />
                      Complete Setup Guide - Follow These Steps
                    </h3>

                    <div className="space-y-6">
                      {/* Step 1 */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#4A2B7C] text-white rounded-full flex items-center justify-center font-bold">
                            1
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-2">Create Your Google Sheet</h4>
                            <p className="text-sm text-gray-700 mb-2">
                              Open Google Sheets and create a new spreadsheet. Name it something like "PropSarathi
                              Website Forms"
                            </p>
                            <div className="bg-gray-50 p-3 rounded border border-gray-200 text-xs">
                              <p className="font-mono">Go to: sheets.google.com → Click "+ Blank" → Name your sheet</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 2 */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#4A2B7C] text-white rounded-full flex items-center justify-center font-bold">
                            2
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-2">Open Apps Script Editor</h4>
                            <p className="text-sm text-gray-700 mb-2">
                              In your Google Sheet, click on <strong>Extensions</strong> menu → Select{" "}
                              <strong>Apps Script</strong>
                            </p>
                            <div className="bg-gray-50 p-3 rounded border border-gray-200 text-xs">
                              <p className="font-mono">Extensions → Apps Script (A new tab will open)</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 3 */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#4A2B7C] text-white rounded-full flex items-center justify-center font-bold">
                            3
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-2">Paste the Webhook Code</h4>
                            <p className="text-sm text-gray-700 mb-2">
                              Delete any existing code and paste this script:
                            </p>
                            <div className="bg-gray-900 text-gray-100 p-4 rounded border border-gray-700 text-xs overflow-x-auto">
                              <pre className="font-mono whitespace-pre">{`function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Create headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'First Name', 'Last Name', 
        'Email', 'Phone', 'City', 'Property Type', 'Budget', 
        'Message', 'IP Address', 'User Agent', 'Status']);
    }
    
    // Add the form data
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.firstName || '',
      data.lastName || '',
      data.email || '',
      data.phone || '',
      data.city || '',
      data.propertyType || '',
      data.budget || '',
      data.message || '',
      data.ipAddress || '',
      data.userAgent || '',
      data.status || 'New'
    ]);
    
    return ContentService.createTextOutput(
      JSON.stringify({success: true})
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch(error) {
    return ContentService.createTextOutput(
      JSON.stringify({success: false, error: error.toString()})
    ).setMimeType(ContentService.MimeType.JSON);
  }
}`}</pre>
                            </div>
                            <p className="text-xs text-gray-600 mt-2">
                              💡 Tip: Click the code box above and press Ctrl+A (or Cmd+A on Mac) to select all, then
                              Ctrl+C to copy
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Step 4 */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#4A2B7C] text-white rounded-full flex items-center justify-center font-bold">
                            4
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-2">Deploy as Web App</h4>
                            <p className="text-sm text-gray-700 mb-2">
                              Click the <strong>Deploy</strong> button (top right) → Select{" "}
                              <strong>New deployment</strong>
                            </p>
                            <div className="bg-amber-50 p-3 rounded border border-amber-200 text-xs space-y-2">
                              <p className="font-semibold text-amber-900">Important Settings:</p>
                              <ul className="list-disc list-inside space-y-1 text-amber-800">
                                <li>Click the gear icon ⚙️ next to "Select type"</li>
                                <li>
                                  Choose <strong>"Web app"</strong>
                                </li>
                                <li>
                                  Set <strong>"Execute as"</strong> to <strong>"Me"</strong>
                                </li>
                                <li>
                                  Set <strong>"Who has access"</strong> to <strong>"Anyone"</strong>
                                </li>
                                <li>
                                  Click <strong>"Deploy"</strong>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 5 */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#4A2B7C] text-white rounded-full flex items-center justify-center font-bold">
                            5
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-2">Authorize the Script</h4>
                            <p className="text-sm text-gray-700 mb-2">
                              Google will ask for permissions. Click <strong>"Authorize access"</strong>
                            </p>
                            <div className="bg-red-50 p-3 rounded border border-red-200 text-xs space-y-2">
                              <p className="font-semibold text-red-900">⚠️ You might see a warning:</p>
                              <ul className="list-disc list-inside space-y-1 text-red-800">
                                <li>
                                  Click <strong>"Advanced"</strong>
                                </li>
                                <li>
                                  Click <strong>"Go to [Your Project Name] (unsafe)"</strong>
                                </li>
                                <li>
                                  Click <strong>"Allow"</strong>
                                </li>
                                <li>This is normal - you're authorizing your own script</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 6 */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#4A2B7C] text-white rounded-full flex items-center justify-center font-bold">
                            6
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-2">Copy Your Webhook URL</h4>
                            <p className="text-sm text-gray-700 mb-2">
                              After deployment, you'll see a <strong>"Web app URL"</strong>. Copy this URL!
                            </p>
                            <div className="bg-secondary/10 p-3 rounded border border-secondary/20 text-xs">
                              <p className="font-semibold text-secondary mb-1">Your URL will look like:</p>
                              <p className="font-mono text-gray-700 break-all">
                                https://script.google.com/macros/s/AKfycby...YOUR_ID.../exec
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 7 */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#4A2B7C] text-white rounded-full flex items-center justify-center font-bold">
                            7
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-2">Paste URL Below & Save</h4>
                            <p className="text-sm text-gray-700 mb-2">
                              Paste your webhook URL in the <strong>"Website Forms Webhook URL"</strong> field below,
                              enter your admin password, and click <strong>"Save Webhook Configuration"</strong>
                            </p>
                            <div className="bg-secondary/10 p-3 rounded border border-secondary/20 text-xs">
                              <p className="font-semibold text-secondary">
                                ✅ That's it! Your forms will now save to Google Sheets automatically!
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-sm text-blue-900 mb-2">📝 Need Help?</h4>
                      <ul className="text-xs text-blue-800 space-y-1">
                        <li>• Make sure you're logged into the correct Google account</li>
                        <li>
                          • The webhook URL must end with <code className="bg-blue-100 px-1 rounded">/exec</code>
                        </li>
                        <li>• Test by submitting a form on your website after saving</li>
                        <li>• Check your Google Sheet - data should appear in real-time</li>
                        <li>• For Partner & RM sheets, repeat steps 1-6 with separate Google Sheets</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSaveGoogleSheetsConfig} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="websiteFormsWebhook" className="text-base font-semibold">
                      Website Forms Webhook URL *
                    </Label>
                    <Input
                      id="websiteFormsWebhook"
                      type="url"
                      placeholder="https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
                      value={googleSheetsConfig.websiteFormsWebhook}
                      onChange={(e) =>
                        setGoogleSheetsConfig({ ...googleSheetsConfig, websiteFormsWebhook: e.target.value })
                      }
                      required
                      className="font-mono text-sm"
                    />
                    <p className="text-xs text-gray-500">
                      📋 Paste the Web app URL from Step 6 above - this will receive all website contact form
                      submissions
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="partnerWebhook" className="text-base font-semibold">
                      Partner Portal Webhook URL (Optional)
                    </Label>
                    <Input
                      id="partnerWebhook"
                      type="url"
                      placeholder="https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
                      value={googleSheetsConfig.partnerWebhook}
                      onChange={(e) => setGoogleSheetsConfig({ ...googleSheetsConfig, partnerWebhook: e.target.value })}
                      className="font-mono text-sm"
                    />
                    <p className="text-xs text-gray-500">
                      🤝 Create a separate Google Sheet for partner data and paste its webhook URL here
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rmWebhook" className="text-base font-semibold">
                      RM Portal Webhook URL (Optional)
                    </Label>
                    <Input
                      id="rmWebhook"
                      type="url"
                      placeholder="https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
                      value={googleSheetsConfig.rmWebhook}
                      onChange={(e) => setGoogleSheetsConfig({ ...googleSheetsConfig, rmWebhook: e.target.value })}
                      className="font-mono text-sm"
                    />
                    <p className="text-xs text-gray-500">
                      👥 Create a separate Google Sheet for RM data and paste its webhook URL here
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="adminPassword" className="text-base font-semibold">
                      Admin Password (Required to Save) *
                    </Label>
                    <Input
                      id="adminPassword"
                      type="password"
                      placeholder="Enter Admin123 to confirm"
                      value={googleSheetsConfig.adminPassword}
                      onChange={(e) => setGoogleSheetsConfig({ ...googleSheetsConfig, adminPassword: e.target.value })}
                      required
                    />
                    <p className="text-xs text-gray-500">
                      🔒 Enter your admin password (Admin123) to save the webhook configuration
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#4A2B7C] hover:bg-[#3a2260] text-lg py-6"
                    disabled={isSavingConfig}
                  >
                    {isSavingConfig ? "Saving Configuration..." : "💾 Save Webhook Configuration"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
