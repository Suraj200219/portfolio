import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json()

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Log the message (in production, integrate with email service like SendGrid, Resend, etc.)
    console.log("[v0] Contact form submission:", { name, email, message })

    // For demo purposes, we're just logging the data
    // In production, you would integrate with an email service like:
    // - SendGrid
    // - Resend
    // - Nodemailer
    // - AWS SES
    // - etc.

    return NextResponse.json(
      {
        success: true,
        message: "Message received. Thank you for contacting!",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error processing contact form:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
