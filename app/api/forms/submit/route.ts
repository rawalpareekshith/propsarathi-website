import { type NextRequest, NextResponse } from "next/server"
import { submitToGoogleSheet } from "@/lib/webhookStorage"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { formType, data, webhookUrl: clientWebhookUrl } = body

    console.log("[v0] ========== FORM SUBMISSION START ==========")
    console.log("[v0] Form type:", formType)

    let webhookUrl = ""

    if (formType === "website" || formType === "contact") {
      webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL || clientWebhookUrl || ""
    } else if (formType === "partner") {
      webhookUrl = process.env.GOOGLE_SHEETS_PARTNER_WEBHOOK_URL || clientWebhookUrl || ""
    } else if (formType === "rm") {
      webhookUrl = process.env.GOOGLE_SHEETS_RM_WEBHOOK_URL || clientWebhookUrl || ""
    }

    console.log(
      "[v0] Webhook URL source:",
      process.env.GOOGLE_SHEETS_WEBHOOK_URL
        ? "Environment Variable"
        : clientWebhookUrl
          ? "Client Config"
          : "NOT CONFIGURED",
    )
    console.log("[v0] Webhook URL configured:", webhookUrl ? "YES" : "NO")

    if (!formType || !data) {
      console.error("[v0] Missing formType or data")
      return NextResponse.json({ success: false, message: "Missing formType or data" }, { status: 400 })
    }

    if (!webhookUrl || webhookUrl.trim() === "") {
      console.error("[v0] ✗ No webhook URL configured for form type:", formType)
      return NextResponse.json(
        {
          success: false,
          message: `Google Sheets webhook not configured. Please add GOOGLE_SHEETS_WEBHOOK_URL in the Vars section or configure it in the Admin Portal.`,
        },
        { status: 400 },
      )
    }

    console.log("[v0] Using webhook URL:", webhookUrl.substring(0, 60) + "...")

    let phoneNumber = data.phone || ""
    const countryCode = data.countryCode || "+91"

    // Remove any non-digit characters from phone
    phoneNumber = phoneNumber.replace(/\D/g, "")

    // If phone starts with country code digits, remove them
    if (phoneNumber.startsWith("91") && phoneNumber.length > 10) {
      phoneNumber = phoneNumber.substring(2)
    }

    // Prepare data for Google Sheets
    const sheetData = {
      timestamp: new Date().toISOString(),
      firstName: data.firstName || "",
      lastName: data.lastName || "",
      email: data.email || "",
      phone: phoneNumber, // Clean phone number without country code
      countryCode: countryCode, // Country code separately
      city: data.city || "",
      propertyType: data.propertyType || "",
      budget: data.budget || "",
      message: data.message || "",
      source: data.source || "Website", // Track source
      status: "New",
    }

    console.log("[v0] Submitting to Google Sheets...")
    const result = await submitToGoogleSheet(webhookUrl, sheetData)

    if (!result.success) {
      console.error("[v0] ✗ Failed to submit to Google Sheets:", result.error)
      return NextResponse.json(
        {
          success: false,
          message: "Failed to submit to Google Sheets: " + result.error,
        },
        { status: 500 },
      )
    }

    console.log("[v0] ✓ Form submitted successfully to Google Sheets!")
    console.log("[v0] ========== FORM SUBMISSION END ==========")

    return NextResponse.json({
      success: true,
      message: "Form submitted successfully to Google Sheets",
    })
  } catch (error) {
    console.error("[v0] ✗ Error submitting form:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit form",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
