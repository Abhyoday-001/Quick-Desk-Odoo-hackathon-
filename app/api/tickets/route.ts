import { type NextRequest, NextResponse } from "next/server"
import { TicketService } from "@/lib/tickets"
import { AuthService } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    // Get current user
    const { user, profile } = await AuthService.getCurrentUser()

    if (!user || !profile) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const filters = {
      userId: profile.role === "user" ? profile.id : undefined,
      status: searchParams.get("status") || undefined,
      category: searchParams.get("category") || undefined,
      priority: searchParams.get("priority") || undefined,
      search: searchParams.get("search") || undefined,
      assignedTo: searchParams.get("assignedTo") || undefined,
      page: Number.parseInt(searchParams.get("page") || "1"),
      limit: Number.parseInt(searchParams.get("limit") || "10"),
    }

    const result = await TicketService.getTickets(filters)

    return NextResponse.json(result)
  } catch (error: any) {
    console.error("Get tickets error:", error)
    return NextResponse.json({ error: error.message || "Failed to get tickets" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get current user
    const { user, profile } = await AuthService.getCurrentUser()

    if (!user || !profile) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { subject, description, category_id, priority } = body

    // Validate required fields
    if (!subject || !description) {
      return NextResponse.json({ error: "Subject and description are required" }, { status: 400 })
    }

    // Create ticket
    const ticket = await TicketService.createTicket({
      subject,
      description,
      category_id,
      priority: priority || "medium",
      created_by: profile.id,
    })

    return NextResponse.json({
      message: "Ticket created successfully",
      ticket,
    })
  } catch (error: any) {
    console.error("Create ticket error:", error)
    return NextResponse.json({ error: error.message || "Failed to create ticket" }, { status: 500 })
  }
}
