import { type NextRequest, NextResponse } from "next/server"
import { TicketService } from "@/lib/tickets"
import { AuthService } from "@/lib/auth"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Get current user
    const { user, profile } = await AuthService.getCurrentUser()

    if (!user || !profile) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticket = await TicketService.getTicket(params.id)

    // Check if user has access to this ticket
    if (profile.role === "user" && ticket.created_by !== profile.id) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    return NextResponse.json(ticket)
  } catch (error: any) {
    console.error("Get ticket error:", error)
    return NextResponse.json({ error: error.message || "Failed to get ticket" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Get current user
    const { user, profile } = await AuthService.getCurrentUser()

    if (!user || !profile) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only agents and admins can update tickets
    if (profile.role === "user") {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    const body = await request.json()
    const ticket = await TicketService.updateTicket(params.id, body)

    return NextResponse.json({
      message: "Ticket updated successfully",
      ticket,
    })
  } catch (error: any) {
    console.error("Update ticket error:", error)
    return NextResponse.json({ error: error.message || "Failed to update ticket" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Get current user
    const { user, profile } = await AuthService.getCurrentUser()

    if (!user || !profile) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only admins can delete tickets
    if (profile.role !== "admin") {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    await TicketService.deleteTicket(params.id)

    return NextResponse.json({
      message: "Ticket deleted successfully",
    })
  } catch (error: any) {
    console.error("Delete ticket error:", error)
    return NextResponse.json({ error: error.message || "Failed to delete ticket" }, { status: 500 })
  }
}
