"use client"

import type React from "react"

import { useState } from "react"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  Building2,
  Users,
  LogOut,
  TrendingUp,
  Upload,
  CheckCircle2,
  XCircle,
  Search,
  Plus,
  Edit,
  Copy,
  UserPlus,
} from "lucide-react"

const approvedRMs = [
  { id: 1, name: "Rajesh Kumar", email: "rajesh@propsarathi.com", status: "active" },
  { id: 2, name: "Priya Sharma", email: "priya@propsarathi.com", status: "active" },
  { id: 3, name: "Amit Patel", email: "amit@propsarathi.com", status: "active" },
  { id: 4, name: "Sneha Reddy", email: "sneha@propsarathi.com", status: "active" },
  { id: 5, name: "Vikram Singh", email: "vikram@propsarathi.com", status: "active" },
  { id: 6, name: "Anita Desai", email: "anita@propsarathi.com", status: "active" },
]

const countryCodes = [
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+971", country: "UAE", flag: "🇦🇪" },
  { code: "+1", country: "USA", flag: "🇺🇸" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+65", country: "Singapore", flag: "🇸🇬" },
  { code: "+60", country: "Malaysia", flag: "🇲🇾" },
]

const cities = ["Dubai", "Bangalore", "Mumbai", "Delhi", "Abu Dhabi", "Sharjah", "Pune", "Hyderabad"]
const propertyTypes = ["Apartment", "Villa", "Penthouse", "Studio", "Townhouse", "Plot"]
const budgetRanges = ["Under $250K", "$250K - $500K", "$500K - $750K", "$750K - $1M", "$1M - $2M", "Above $2M"]

export default function PartnerPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [currentView, setCurrentView] = useState<"dashboard" | "create-lead" | "profile">("dashboard")

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [emailConfirm, setEmailConfirm] = useState("")
  const [countryCode, setCountryCode] = useState("+91")
  const [phone, setPhone] = useState("")
  const [phoneConfirm, setPhoneConfirm] = useState("")
  const [occupation, setOccupation] = useState("")
  const [rmSearch, setRmSearch] = useState("")
  const [selectedRM, setSelectedRM] = useState<(typeof approvedRMs)[0] | null>(null)
  const [showRMSuggestions, setShowRMSuggestions] = useState(false)
  const [panCard, setPanCard] = useState<File | null>(null)
  const [aadharCard, setAadharCard] = useState<File | null>(null)
  const [applicationNo, setApplicationNo] = useState("")

  const [emailMatch, setEmailMatch] = useState<boolean | null>(null)
  const [phoneMatch, setPhoneMatch] = useState<boolean | null>(null)

  // Lead creation form states
  const [showCreateLeadDialog, setShowCreateLeadDialog] = useState(false)
  const [clientName, setClientName] = useState("")
  const [clientCountryCode, setClientCountryCode] = useState("+91")
  const [clientPhone, setClientPhone] = useState("")
  const [clientEmail, setClientEmail] = useState("")
  const [clientBudget, setClientBudget] = useState("")
  const [interestedCities, setInterestedCities] = useState<string[]>([])
  const [planningToBuy, setPlanningToBuy] = useState("")
  const [propertyType, setPropertyType] = useState("")
  const [takeReference, setTakeReference] = useState("")
  const [alternatePhone, setAlternatePhone] = useState("")
  const [notes, setNotes] = useState("")

  // Profile edit states
  const [showEditProfileDialog, setShowEditProfileDialog] = useState(false)
  const [editOccupation, setEditOccupation] = useState(occupation)
  const [editPanCard, setEditPanCard] = useState<File | null>(null)
  const [editAadharCard, setEditAadharCard] = useState<File | null>(null)

  // Mock leads data for partner
  const [partnerLeads, setPartnerLeads] = useState([
    {
      id: 1,
      clientName: "Suresh Reddy",
      clientEmail: "suresh@example.com",
      clientPhone: "+91 98765 11111",
      budget: "$500K - $750K",
      city: "Bangalore",
      propertyType: "Apartment",
      rmName: "Rajesh Kumar",
      stage: "Qualified",
      createdDate: "2024-10-10",
      lastUpdated: "2024-10-15",
    },
    {
      id: 2,
      clientName: "Neha Gupta",
      clientEmail: "neha@example.com",
      clientPhone: "+971 50 999 8888",
      budget: "$1M - $2M",
      city: "Dubai",
      propertyType: "Villa",
      rmName: "Priya Sharma",
      stage: "Negotiation",
      createdDate: "2024-10-12",
      lastUpdated: "2024-10-17",
    },
  ])

  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: "Amit Kumar",
      email: "amit@example.com",
      phone: "+91 98765 44444",
      status: "active",
      role: "Sales Executive",
      joinedDate: "2024-09-01",
    },
    {
      id: 2,
      name: "Sneha Patel",
      email: "sneha@example.com",
      phone: "+91 87654 33333",
      status: "active",
      role: "Marketing Manager",
      joinedDate: "2024-09-15",
    },
  ])
  const [showAddTeamMemberDialog, setShowAddTeamMemberDialog] = useState(false)
  const [newMemberName, setNewMemberName] = useState("")
  const [newMemberEmail, setNewMemberEmail] = useState("")
  const [newMemberPhone, setNewMemberPhone] = useState("")
  const [newMemberRole, setNewMemberRole] = useState("")
  const [teamLink, setTeamLink] = useState("")

  const filteredRMs =
    rmSearch.length >= 3
      ? approvedRMs.filter(
          (rm) =>
            rm.name.toLowerCase().includes(rmSearch.toLowerCase()) ||
            rm.email.toLowerCase().includes(rmSearch.toLowerCase()),
        )
      : []

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple mock authentication
    if (username && password) {
      setIsLoggedIn(true)
    }
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !fullName ||
      !email ||
      !emailConfirm ||
      !phone ||
      !phoneConfirm ||
      !occupation ||
      !selectedRM ||
      !panCard ||
      !aadharCard
    ) {
      alert("All fields are mandatory!")
      return
    }

    // Validate email match
    if (email !== emailConfirm) {
      alert("Email addresses do not match!")
      return
    }

    // Validate phone match
    if (phone !== phoneConfirm) {
      alert("Phone numbers do not match!")
      return
    }

    // Generate Application Number
    const appNo = generateApplicationNumber(fullName)
    setApplicationNo(appNo)

    const link = generateTeamLink(fullName)
    setTeamLink(link)

    // Show success message
    alert(`Registration Successful!\nYour Application Number: ${appNo}\nAssigned RM: ${selectedRM.name}`)

    // Mock login after registration
    setIsLoggedIn(true)
  }

  const generateApplicationNumber = (name: string): string => {
    // 3 random alphabets
    const randomLetters = Array.from({ length: 3 }, () =>
      String.fromCharCode(65 + Math.floor(Math.random() * 26)),
    ).join("")

    // 2 digits of month + 4 digits of year
    const now = new Date()
    const month = String(now.getMonth() + 1).padStart(2, "0")
    const year = now.getFullYear()

    // First letter of first name and first letter of last name
    const nameParts = name.trim().split(" ")
    const firstInitial = nameParts[0]?.[0]?.toUpperCase() || "X"
    const lastInitial = nameParts[nameParts.length - 1]?.[0]?.toUpperCase() || "X"

    return `${randomLetters}${month}${year}${firstInitial}${lastInitial}`
  }

  const generateTeamLink = (name: string) => {
    const cleanName = name.toLowerCase().replace(/\s+/g, "")
    return `myteam.propsarathi.com/${cleanName}`
  }

  const handleEmailConfirmChange = (value: string) => {
    setEmailConfirm(value)
    if (value.length > 0) {
      setEmailMatch(email === value)
    } else {
      setEmailMatch(null)
    }
  }

  const handlePhoneConfirmChange = (value: string) => {
    setPhoneConfirm(value)
    if (value.length > 0) {
      setPhoneMatch(phone === value)
    } else {
      setPhoneMatch(null)
    }
  }

  const handleRMSearchChange = (value: string) => {
    setRmSearch(value)
    setShowRMSuggestions(value.length >= 3)
  }

  const handleRMSelect = (rm: (typeof approvedRMs)[0]) => {
    setSelectedRM(rm)
    setRmSearch(rm.name)
    setShowRMSuggestions(false)
  }

  const handlePanCardUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPanCard(e.target.files[0])
    }
  }

  const handleAadharCardUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAadharCard(e.target.files[0])
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsername("")
    setPassword("")
  }

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !clientName ||
      !clientPhone ||
      !clientEmail ||
      !clientBudget ||
      interestedCities.length === 0 ||
      !planningToBuy ||
      !propertyType ||
      !takeReference
    ) {
      alert("Please fill all mandatory fields!")
      return
    }

    const newLead = {
      id: partnerLeads.length + 1,
      clientName,
      clientEmail,
      clientPhone: `${clientCountryCode} ${clientPhone}`,
      budget: clientBudget,
      city: interestedCities.join(", "),
      propertyType,
      rmName: "Pending Assignment",
      stage: "New Lead",
      createdDate: new Date().toISOString().split("T")[0],
      lastUpdated: new Date().toISOString().split("T")[0],
    }

    setPartnerLeads([...partnerLeads, newLead])

    // Reset form
    setClientName("")
    setClientPhone("")
    setClientEmail("")
    setClientBudget("")
    setInterestedCities([])
    setPlanningToBuy("")
    setPropertyType("")
    setTakeReference("")
    setAlternatePhone("")
    setNotes("")

    setShowCreateLeadDialog(false)
    alert("Lead created successfully!")
  }

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault()
    setOccupation(editOccupation)
    if (editPanCard) setPanCard(editPanCard)
    if (editAadharCard) setAadharCard(editAadharCard)
    setShowEditProfileDialog(false)
    alert("Profile updated successfully!")
  }

  const toggleCity = (city: string) => {
    if (interestedCities.includes(city)) {
      setInterestedCities(interestedCities.filter((c) => c !== city))
    } else {
      setInterestedCities([...interestedCities, city])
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

  const handleAddTeamMember = (e: React.FormEvent) => {
    e.preventDefault()

    if (!newMemberName || !newMemberEmail || !newMemberPhone || !newMemberRole) {
      alert("All fields are required!")
      return
    }

    const newMember = {
      id: teamMembers.length + 1,
      name: newMemberName,
      email: newMemberEmail,
      phone: newMemberPhone,
      status: "active",
      role: newMemberRole,
      joinedDate: new Date().toISOString().split("T")[0],
    }

    setTeamMembers([...teamMembers, newMember])

    // Reset form
    setNewMemberName("")
    setNewMemberEmail("")
    setNewMemberPhone("")
    setNewMemberRole("")
    setShowAddTeamMemberDialog(false)

    alert("Team member added successfully!")
  }

  const handleToggleTeamMemberStatus = (id: number) => {
    setTeamMembers(
      teamMembers.map((member) =>
        member.id === id ? { ...member, status: member.status === "active" ? "inactive" : "active" } : member,
      ),
    )
  }

  const copyTeamLink = () => {
    navigator.clipboard.writeText(`https://${teamLink}`)
    alert("Team link copied to clipboard!")
  }

  // Login/Register Screen
  if (!isLoggedIn) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-white p-4">
          <Card className="w-full max-w-2xl shadow-xl">
            <CardHeader className="space-y-1 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-emerald-100 rounded-full">
                  <Building2 className="h-8 w-8 text-emerald-600" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold">Partner Portal</CardTitle>
              <CardDescription>Access your real estate dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-username">Username</Label>
                      <Input
                        id="login-username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="login-password">Password</Label>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Login
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="register">
                  <form onSubmit={handleRegister} className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <Label htmlFor="fullName">
                        Full Name as per Govt ID <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                      />
                    </div>

                    {/* Email Address */}
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email Address <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    {/* Re-enter Email with progressive validation */}
                    <div className="space-y-2">
                      <Label htmlFor="emailConfirm">
                        Re-enter Email Address <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <Input
                          id="emailConfirm"
                          type="email"
                          placeholder="Re-enter your email"
                          value={emailConfirm}
                          onChange={(e) => handleEmailConfirmChange(e.target.value)}
                          className={
                            emailMatch === false
                              ? "border-red-500 pr-10"
                              : emailMatch === true
                                ? "border-emerald-500 pr-10"
                                : ""
                          }
                          required
                        />
                        {emailMatch !== null && (
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            {emailMatch ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            ) : (
                              <XCircle className="h-5 w-5 text-red-500" />
                            )}
                          </div>
                        )}
                      </div>
                      {emailMatch === false && <p className="text-xs text-red-500">Email addresses do not match</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        Phone Number <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex gap-2">
                        <Select value={countryCode} onValueChange={setCountryCode}>
                          <SelectTrigger className="w-[140px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {countryCodes.map((country) => (
                              <SelectItem key={country.code} value={country.code}>
                                <span className="flex items-center gap-2">
                                  <span>{country.flag}</span>
                                  <span>{country.code}</span>
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="XXXXX XXXXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="flex-1"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phoneConfirm">
                        Re-enter Phone Number <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <Input
                          id="phoneConfirm"
                          type="tel"
                          placeholder="Re-enter your phone number"
                          value={phoneConfirm}
                          onChange={(e) => handlePhoneConfirmChange(e.target.value)}
                          className={
                            phoneMatch === false
                              ? "border-red-500 pr-10"
                              : phoneMatch === true
                                ? "border-emerald-500 pr-10"
                                : ""
                          }
                          required
                        />
                        {phoneMatch !== null && (
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            {phoneMatch ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            ) : (
                              <XCircle className="h-5 w-5 text-red-500" />
                            )}
                          </div>
                        )}
                      </div>
                      {phoneMatch === false && <p className="text-xs text-red-500">Phone numbers do not match</p>}
                    </div>

                    {/* Occupation */}
                    <div className="space-y-2">
                      <Label htmlFor="occupation">
                        Occupation <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="occupation"
                        type="text"
                        placeholder="Enter your occupation"
                        value={occupation}
                        onChange={(e) => setOccupation(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rmSearch">
                        Search PropSarathi RM <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="rmSearch"
                            type="text"
                            placeholder="Type at least 3 letters to search..."
                            value={rmSearch}
                            onChange={(e) => handleRMSearchChange(e.target.value)}
                            onFocus={() => rmSearch.length >= 3 && setShowRMSuggestions(true)}
                            className={`pl-10 ${selectedRM ? "border-emerald-500" : ""}`}
                            required
                          />
                          {selectedRM && (
                            <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500" />
                          )}
                        </div>

                        {/* Autocomplete dropdown */}
                        {showRMSuggestions && filteredRMs.length > 0 && (
                          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto">
                            {filteredRMs.map((rm) => (
                              <button
                                key={rm.id}
                                type="button"
                                onClick={() => handleRMSelect(rm)}
                                className="w-full px-4 py-3 text-left hover:bg-emerald-50 border-b last:border-b-0 transition-colors"
                              >
                                <div className="font-medium text-sm">{rm.name}</div>
                                <div className="text-xs text-gray-600">{rm.email}</div>
                              </button>
                            ))}
                          </div>
                        )}

                        {rmSearch.length >= 3 && filteredRMs.length === 0 && showRMSuggestions && (
                          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-4 text-sm text-gray-600">
                            No RM found matching your search
                          </div>
                        )}
                      </div>
                      {selectedRM && (
                        <p className="text-xs text-emerald-600">
                          Selected RM: {selectedRM.name} ({selectedRM.email})
                        </p>
                      )}
                      {rmSearch.length > 0 && rmSearch.length < 3 && (
                        <p className="text-xs text-gray-500">Type at least 3 characters to search for RMs</p>
                      )}
                    </div>

                    {/* Document Upload Section */}
                    <div className="space-y-4 pt-4 border-t">
                      <h3 className="font-semibold text-sm">
                        Upload Your Documents <span className="text-red-500">*</span>
                      </h3>

                      {/* PAN Card Upload */}
                      <div className="space-y-2">
                        <Label htmlFor="panCard">
                          a. Upload Your PAN Card <span className="text-red-500">*</span>
                        </Label>
                        <div className="flex items-center gap-2">
                          <Input
                            id="panCard"
                            type="file"
                            accept="image/*,.pdf"
                            onChange={handlePanCardUpload}
                            required
                            className="cursor-pointer"
                          />
                          {panCard && <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />}
                        </div>
                        {panCard && (
                          <p className="text-xs text-emerald-600">
                            <Upload className="h-3 w-3 inline mr-1" />
                            {panCard.name}
                          </p>
                        )}
                      </div>

                      {/* Aadhar Card Upload */}
                      <div className="space-y-2">
                        <Label htmlFor="aadharCard">
                          b. Upload Your Aadhar Card <span className="text-red-500">*</span>
                        </Label>
                        <div className="flex items-center gap-2">
                          <Input
                            id="aadharCard"
                            type="file"
                            accept="image/*,.pdf"
                            onChange={handleAadharCardUpload}
                            required
                            className="cursor-pointer"
                          />
                          {aadharCard && <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />}
                        </div>
                        {aadharCard && (
                          <p className="text-xs text-emerald-600">
                            <Upload className="h-3 w-3 inline mr-1" />
                            {aadharCard.name}
                          </p>
                        )}
                      </div>
                    </div>

                    <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Register Now
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      <span className="text-red-500">*</span> All fields are mandatory
                    </p>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </>
    )
  }

  // Dashboard Screen (after login)
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Dashboard Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="h-8 w-8 text-emerald-600" />
              <div>
                <h1 className="text-xl font-bold">Partner Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome back, {username || fullName}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="border-gray-300 bg-transparent">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {applicationNo && (
            <Card className="mb-6 bg-emerald-50 border-emerald-200">
              <CardContent className="py-4">
                <p className="text-sm font-medium text-emerald-900">
                  Your Application Number: <span className="font-bold text-lg">{applicationNo}</span>
                </p>
              </CardContent>
            </Card>
          )}

          {teamLink && (
            <Card className="mb-6 bg-blue-50 border-blue-200">
              <CardContent className="py-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-900 mb-1">Your Team Link:</p>
                  <p className="text-lg font-bold text-blue-700">{teamLink}</p>
                </div>
                <Button onClick={copyTeamLink} variant="outline" className="border-blue-300 bg-transparent">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Link
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Leads</CardTitle>
                <Users className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{partnerLeads.length}</div>
                <p className="text-xs text-gray-600 mt-1">All time</p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Active Leads</CardTitle>
                <TrendingUp className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{partnerLeads.filter((l) => l.stage !== "Closed").length}</div>
                <p className="text-xs text-gray-600 mt-1">In progress</p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Closed Deals</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{partnerLeads.filter((l) => l.stage === "Closed").length}</div>
                <p className="text-xs text-gray-600 mt-1">Successful conversions</p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Team Members</CardTitle>
                <Users className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{teamMembers.filter((m) => m.status === "active").length}</div>
                <p className="text-xs text-gray-600 mt-1">Active members</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="leads" className="space-y-6">
            <TabsList className="bg-white border">
              <TabsTrigger value="leads">My Leads</TabsTrigger>
              <TabsTrigger value="performance">Lead Performance</TabsTrigger>
              <TabsTrigger value="team">My Team</TabsTrigger>
              <TabsTrigger value="profile">Profile Settings</TabsTrigger>
            </TabsList>

            {/* My Leads Tab */}
            <TabsContent value="leads" className="space-y-4">
              <Card className="bg-white">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>My Leads</CardTitle>
                    <CardDescription>Create and manage your client leads</CardDescription>
                  </div>
                  <Dialog open={showCreateLeadDialog} onOpenChange={setShowCreateLeadDialog}>
                    <DialogTrigger asChild>
                      <Button className="bg-emerald-600 hover:bg-emerald-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Lead
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Create New Lead</DialogTitle>
                        <DialogDescription>Fill in the client details to create a new lead</DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleCreateLead} className="space-y-4 py-4">
                        {/* 1. Client Full Name */}
                        <div className="space-y-2">
                          <Label htmlFor="clientName">
                            1. Client Full Name <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="clientName"
                            placeholder="Enter client's full name"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            required
                          />
                        </div>

                        {/* 2. Client Phone Number with Country Code */}
                        <div className="space-y-2">
                          <Label htmlFor="clientPhone">
                            2. Client Phone Number <span className="text-red-500">*</span>
                          </Label>
                          <div className="flex gap-2">
                            <Select value={clientCountryCode} onValueChange={setClientCountryCode}>
                              <SelectTrigger className="w-[140px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {countryCodes.map((country) => (
                                  <SelectItem key={country.code} value={country.code}>
                                    <span className="flex items-center gap-2">
                                      <span>{country.flag}</span>
                                      <span>{country.code}</span>
                                    </span>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Input
                              id="clientPhone"
                              type="tel"
                              placeholder="XXXXX XXXXX"
                              value={clientPhone}
                              onChange={(e) => setClientPhone(e.target.value)}
                              className="flex-1"
                              required
                            />
                          </div>
                        </div>

                        {/* 3. Client Email */}
                        <div className="space-y-2">
                          <Label htmlFor="clientEmail">
                            3. Client Email <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="clientEmail"
                            type="email"
                            placeholder="client@example.com"
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            required
                          />
                        </div>

                        {/* 4. Client Budget */}
                        <div className="space-y-2">
                          <Label htmlFor="clientBudget">
                            4. Client Budget <span className="text-red-500">*</span>
                          </Label>
                          <Select value={clientBudget} onValueChange={setClientBudget} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              {budgetRanges.map((range) => (
                                <SelectItem key={range} value={range}>
                                  {range}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {/* 5. Cities Interested */}
                        <div className="space-y-2">
                          <Label>
                            5. Cities Interested <span className="text-red-500">*</span>
                          </Label>
                          <div className="grid grid-cols-2 gap-2">
                            {cities.map((city) => (
                              <button
                                key={city}
                                type="button"
                                onClick={() => toggleCity(city)}
                                className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
                                  interestedCities.includes(city)
                                    ? "bg-emerald-600 text-white border-emerald-600"
                                    : "bg-white text-gray-700 border-gray-300 hover:border-emerald-600"
                                }`}
                              >
                                {city}
                              </button>
                            ))}
                          </div>
                          {interestedCities.length > 0 && (
                            <p className="text-xs text-emerald-600">Selected: {interestedCities.join(", ")}</p>
                          )}
                        </div>

                        {/* 6. When Planning to Buy */}
                        <div className="space-y-2">
                          <Label htmlFor="planningToBuy">
                            6. When Planning to Buy <span className="text-red-500">*</span>
                          </Label>
                          <Select value={planningToBuy} onValueChange={setPlanningToBuy} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timeframe" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Immediately">Immediately</SelectItem>
                              <SelectItem value="Within 1 month">Within 1 month</SelectItem>
                              <SelectItem value="1-3 months">1-3 months</SelectItem>
                              <SelectItem value="3-6 months">3-6 months</SelectItem>
                              <SelectItem value="6-12 months">6-12 months</SelectItem>
                              <SelectItem value="Just exploring">Just exploring</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* 7. Property Type */}
                        <div className="space-y-2">
                          <Label htmlFor="propertyType">
                            7. Property Type Interested <span className="text-red-500">*</span>
                          </Label>
                          <Select value={propertyType} onValueChange={setPropertyType} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select property type" />
                            </SelectTrigger>
                            <SelectContent>
                              {propertyTypes.map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {/* 8. Take Reference */}
                        <div className="space-y-2">
                          <Label>
                            8. Should we take your reference? <span className="text-red-500">*</span>
                          </Label>
                          <div className="flex gap-4">
                            <button
                              type="button"
                              onClick={() => setTakeReference("Yes")}
                              className={`flex-1 px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
                                takeReference === "Yes"
                                  ? "bg-emerald-600 text-white border-emerald-600"
                                  : "bg-white text-gray-700 border-gray-300 hover:border-emerald-600"
                              }`}
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setTakeReference("No")}
                              className={`flex-1 px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
                                takeReference === "No"
                                  ? "bg-emerald-600 text-white border-emerald-600"
                                  : "bg-white text-gray-700 border-gray-300 hover:border-emerald-600"
                              }`}
                            >
                              No
                            </button>
                          </div>
                        </div>

                        {/* 9. Alternate Mobile Number */}
                        <div className="space-y-2">
                          <Label htmlFor="alternatePhone">9. Client Alternate Mobile Number</Label>
                          <Input
                            id="alternatePhone"
                            type="tel"
                            placeholder="Optional alternate number"
                            value={alternatePhone}
                            onChange={(e) => setAlternatePhone(e.target.value)}
                          />
                        </div>

                        {/* 10. Notes */}
                        <div className="space-y-2">
                          <Label htmlFor="notes">10. Enter Notes (Optional)</Label>
                          <Textarea
                            id="notes"
                            placeholder="Any additional information about the client..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={4}
                          />
                        </div>

                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                          Create Lead
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-medium text-sm">Client Name</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">Contact</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">Budget</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">City</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">Property Type</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">Stage</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">Created</th>
                        </tr>
                      </thead>
                      <tbody>
                        {partnerLeads.map((lead) => (
                          <tr key={lead.id} className="border-b last:border-0 hover:bg-gray-50">
                            <td className="py-3 px-4 text-sm font-medium">{lead.clientName}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">
                              <div>{lead.clientEmail}</div>
                              <div className="text-xs">{lead.clientPhone}</div>
                            </td>
                            <td className="py-3 px-4 text-sm">{lead.budget}</td>
                            <td className="py-3 px-4 text-sm">{lead.city}</td>
                            <td className="py-3 px-4 text-sm">{lead.propertyType}</td>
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

            {/* Lead Performance Tab */}
            <TabsContent value="performance" className="space-y-4">
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Lead Performance</CardTitle>
                  <CardDescription>Track which RM is handling your leads and their progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {partnerLeads.map((lead) => (
                      <div key={lead.id} className="p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-sm">{lead.clientName}</h3>
                            <p className="text-xs text-gray-600">{lead.clientEmail}</p>
                          </div>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStageColor(lead.stage)}`}
                          >
                            {lead.stage}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600 text-xs">Assigned RM</p>
                            <p className="font-medium">{lead.rmName}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-xs">Property Type</p>
                            <p className="font-medium">{lead.propertyType}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-xs">Budget</p>
                            <p className="font-medium">{lead.budget}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-xs">Last Updated</p>
                            <p className="font-medium">{lead.lastUpdated}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="team" className="space-y-4">
              <Card className="bg-white">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>My Team</CardTitle>
                    <CardDescription>Manage your team members and their access</CardDescription>
                  </div>
                  <Dialog open={showAddTeamMemberDialog} onOpenChange={setShowAddTeamMemberDialog}>
                    <DialogTrigger asChild>
                      <Button className="bg-emerald-600 hover:bg-emerald-700">
                        <UserPlus className="h-4 w-4 mr-2" />
                        Add Team Member
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Team Member</DialogTitle>
                        <DialogDescription>Add a new member to your team</DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleAddTeamMember} className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="memberName">Full Name *</Label>
                          <Input
                            id="memberName"
                            placeholder="Enter full name"
                            value={newMemberName}
                            onChange={(e) => setNewMemberName(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="memberEmail">Email *</Label>
                          <Input
                            id="memberEmail"
                            type="email"
                            placeholder="member@example.com"
                            value={newMemberEmail}
                            onChange={(e) => setNewMemberEmail(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="memberPhone">Phone *</Label>
                          <Input
                            id="memberPhone"
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                            value={newMemberPhone}
                            onChange={(e) => setNewMemberPhone(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="memberRole">Role *</Label>
                          <Input
                            id="memberRole"
                            placeholder="e.g., Sales Executive"
                            value={newMemberRole}
                            onChange={(e) => setNewMemberRole(e.target.value)}
                            required
                          />
                        </div>
                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                          Add Member
                        </Button>
                      </form>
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
                          <th className="text-left py-3 px-4 font-medium text-sm">Role</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">Joined</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">Status</th>
                          <th className="text-left py-3 px-4 font-medium text-sm">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {teamMembers.map((member) => (
                          <tr key={member.id} className="border-b last:border-0 hover:bg-gray-50">
                            <td className="py-3 px-4 text-sm font-medium">{member.name}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{member.email}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{member.phone}</td>
                            <td className="py-3 px-4 text-sm">{member.role}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{member.joinedDate}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                  member.status === "active"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {member.status}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleToggleTeamMemberStatus(member.id)}
                                className={member.status === "active" ? "border-amber-300" : "border-emerald-300"}
                              >
                                {member.status === "active" ? "Deactivate" : "Activate"}
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {teamMembers.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <Users className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No team members yet. Add your first team member to get started!</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Profile Settings Tab */}
            <TabsContent value="profile" className="space-y-4">
              <Card className="bg-white">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Profile Settings</CardTitle>
                    <CardDescription>View and edit your profile information</CardDescription>
                  </div>
                  <Dialog open={showEditProfileDialog} onOpenChange={setShowEditProfileDialog}>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Profile</DialogTitle>
                        <DialogDescription>
                          Update your profile information (Name, Email, and Phone cannot be changed)
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleUpdateProfile} className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="editOccupation">Occupation</Label>
                          <Input
                            id="editOccupation"
                            value={editOccupation}
                            onChange={(e) => setEditOccupation(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="editPanCard">Update PAN Card</Label>
                          <Input
                            id="editPanCard"
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => e.target.files && setEditPanCard(e.target.files[0])}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="editAadharCard">Update Aadhar Card</Label>
                          <Input
                            id="editAadharCard"
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => e.target.files && setEditAadharCard(e.target.files[0])}
                          />
                        </div>
                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                          Update Profile
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Full Name</p>
                        <p className="font-medium">{fullName}</p>
                        <p className="text-xs text-gray-500 mt-1">Cannot be changed</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Email</p>
                        <p className="font-medium">{email}</p>
                        <p className="text-xs text-gray-500 mt-1">Cannot be changed</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Phone</p>
                        <p className="font-medium">
                          {countryCode} {phone}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">Cannot be changed</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Occupation</p>
                        <p className="font-medium">{occupation}</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Assigned RM</p>
                        <p className="font-medium">{selectedRM?.name || "Not assigned"}</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Application Number</p>
                        <p className="font-medium">{applicationNo || "N/A"}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600 mb-2">Documents</p>
                      <div className="space-y-2">
                        {panCard && (
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span>PAN Card: {panCard.name}</span>
                          </div>
                        )}
                        {aadharCard && (
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span>Aadhar Card: {aadharCard.name}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    )
  }

  // Login/Register Screen (This part is duplicated, should only be one)
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-white p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-emerald-100 rounded-full">
              <Building2 className="h-8 w-8 text-emerald-600" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Partner Portal</CardTitle>
          <CardDescription>Access your real estate dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-username">Username</Label>
                  <Input
                    id="login-username"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Login
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName">
                    Full Name as per Govt ID <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Re-enter Email with progressive validation */}
                <div className="space-y-2">
                  <Label htmlFor="emailConfirm">
                    Re-enter Email Address <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="emailConfirm"
                      type="email"
                      placeholder="Re-enter your email"
                      value={emailConfirm}
                      onChange={(e) => handleEmailConfirmChange(e.target.value)}
                      className={
                        emailMatch === false
                          ? "border-red-500 pr-10"
                          : emailMatch === true
                            ? "border-emerald-500 pr-10"
                            : ""
                      }
                      required
                    />
                    {emailMatch !== null && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        {emailMatch ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                      </div>
                    )}
                  </div>
                  {emailMatch === false && <p className="text-xs text-red-500">Email addresses do not match</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex gap-2">
                    <Select value={countryCode} onValueChange={setCountryCode}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {countryCodes.map((country) => (
                          <SelectItem key={country.code} value={country.code}>
                            <span className="flex items-center gap-2">
                              <span>{country.flag}</span>
                              <span>{country.code}</span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phoneConfirm">
                    Re-enter Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="phoneConfirm"
                      type="tel"
                      placeholder="Re-enter your phone number"
                      value={phoneConfirm}
                      onChange={(e) => handlePhoneConfirmChange(e.target.value)}
                      className={
                        phoneMatch === false
                          ? "border-red-500 pr-10"
                          : phoneMatch === true
                            ? "border-emerald-500 pr-10"
                            : ""
                      }
                      required
                    />
                    {phoneMatch !== null && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        {phoneMatch ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                      </div>
                    )}
                  </div>
                  {phoneMatch === false && <p className="text-xs text-red-500">Phone numbers do not match</p>}
                </div>

                {/* Occupation */}
                <div className="space-y-2">
                  <Label htmlFor="occupation">
                    Occupation <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="occupation"
                    type="text"
                    placeholder="Enter your occupation"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rmSearch">
                    Search PropSarathi RM <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="rmSearch"
                        type="text"
                        placeholder="Type at least 3 letters to search..."
                        value={rmSearch}
                        onChange={(e) => handleRMSearchChange(e.target.value)}
                        onFocus={() => rmSearch.length >= 3 && setShowRMSuggestions(true)}
                        className={`pl-10 ${selectedRM ? "border-emerald-500" : ""}`}
                        required
                      />
                      {selectedRM && (
                        <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500" />
                      )}
                    </div>

                    {/* Autocomplete dropdown */}
                    {showRMSuggestions && filteredRMs.length > 0 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto">
                        {filteredRMs.map((rm) => (
                          <button
                            key={rm.id}
                            type="button"
                            onClick={() => handleRMSelect(rm)}
                            className="w-full px-4 py-3 text-left hover:bg-emerald-50 border-b last:border-b-0 transition-colors"
                          >
                            <div className="font-medium text-sm">{rm.name}</div>
                            <div className="text-xs text-gray-600">{rm.email}</div>
                          </button>
                        ))}
                      </div>
                    )}

                    {rmSearch.length >= 3 && filteredRMs.length === 0 && showRMSuggestions && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-4 text-sm text-gray-600">
                        No RM found matching your search
                      </div>
                    )}
                  </div>
                  {selectedRM && (
                    <p className="text-xs text-emerald-600">
                      Selected RM: {selectedRM.name} ({selectedRM.email})
                    </p>
                  )}
                  {rmSearch.length > 0 && rmSearch.length < 3 && (
                    <p className="text-xs text-gray-500">Type at least 3 characters to search for RMs</p>
                  )}
                </div>

                {/* Document Upload Section */}
                <div className="space-y-4 pt-4 border-t">
                  <h3 className="font-semibold text-sm">
                    Upload Your Documents <span className="text-red-500">*</span>
                  </h3>

                  {/* PAN Card Upload */}
                  <div className="space-y-2">
                    <Label htmlFor="panCard">
                      a. Upload Your PAN Card <span className="text-red-500">*</span>
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="panCard"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handlePanCardUpload}
                        required
                        className="cursor-pointer"
                      />
                      {panCard && <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />}
                    </div>
                    {panCard && (
                      <p className="text-xs text-emerald-600">
                        <Upload className="h-3 w-3 inline mr-1" />
                        {panCard.name}
                      </p>
                    )}
                  </div>

                  {/* Aadhar Card Upload */}
                  <div className="space-y-2">
                    <Label htmlFor="aadharCard">
                      b. Upload Your Aadhar Card <span className="text-red-500">*</span>
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="aadharCard"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleAadharCardUpload}
                        required
                        className="cursor-pointer"
                      />
                      {aadharCard && <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />}
                    </div>
                    {aadharCard && (
                      <p className="text-xs text-emerald-600">
                        <Upload className="h-3 w-3 inline mr-1" />
                        {aadharCard.name}
                      </p>
                    )}
                  </div>
                </div>

                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Register Now
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  <span className="text-red-500">*</span> All fields are mandatory
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
