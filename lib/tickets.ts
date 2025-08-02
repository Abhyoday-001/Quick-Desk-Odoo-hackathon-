import { supabase } from "./supabase"
import type { Ticket } from "./supabase"

export class TicketService {
  // Get tickets with filters
  static async getTickets(
    filters: {
      userId?: string
      status?: string
      category?: string
      priority?: string
      search?: string
      assignedTo?: string
      page?: number
      limit?: number
    } = {},
  ) {
    try {
      let query = supabase.from("tickets").select(`
          *,
          category:categories(*),
          creator:users!tickets_created_by_fkey(*),
          assignee:users!tickets_assigned_to_fkey(*)
        `)

      // Apply filters
      if (filters.userId) {
        query = query.eq("created_by", filters.userId)
      }

      if (filters.status && filters.status !== "all") {
        query = query.eq("status", filters.status)
      }

      if (filters.category && filters.category !== "all") {
        query = query.eq("category_id", filters.category)
      }

      if (filters.priority && filters.priority !== "all") {
        query = query.eq("priority", filters.priority)
      }

      if (filters.assignedTo) {
        query = query.eq("assigned_to", filters.assignedTo)
      }

      if (filters.search) {
        query = query.or(`subject.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
      }

      // Pagination
      const page = filters.page || 1
      const limit = filters.limit || 10
      const from = (page - 1) * limit
      const to = from + limit - 1

      query = query.range(from, to)

      // Order by created_at desc
      query = query.order("created_at", { ascending: false })

      const { data, error, count } = await query

      if (error) throw error

      return { tickets: data || [], total: count || 0 }
    } catch (error) {
      console.error("Get tickets error:", error)
      throw error
    }
  }

  // Get single ticket with messages
  static async getTicket(ticketId: string) {
    try {
      const { data: ticket, error: ticketError } = await supabase
        .from("tickets")
        .select(`
          *,
          category:categories(*),
          creator:users!tickets_created_by_fkey(*),
          assignee:users!tickets_assigned_to_fkey(*)
        `)
        .eq("id", ticketId)
        .single()

      if (ticketError) throw ticketError

      // Get messages
      const { data: messages, error: messagesError } = await supabase
        .from("ticket_messages")
        .select(`
          *,
          user:users(*)
        `)
        .eq("ticket_id", ticketId)
        .order("created_at", { ascending: true })

      if (messagesError) throw messagesError

      // Get attachments
      const { data: attachments, error: attachmentsError } = await supabase
        .from("attachments")
        .select(`
          *,
          uploader:users(*)
        `)
        .eq("ticket_id", ticketId)

      if (attachmentsError) throw attachmentsError

      return {
        ...ticket,
        messages: messages || [],
        attachments: attachments || [],
      }
    } catch (error) {
      console.error("Get ticket error:", error)
      throw error
    }
  }

  // Create new ticket
  static async createTicket(ticketData: {
    subject: string
    description: string
    category_id?: string
    priority: "low" | "medium" | "high" | "urgent"
    created_by: string
    attachments?: File[]
  }) {
    try {
      // Create ticket
      const { data: ticket, error: ticketError } = await supabase
        .from("tickets")
        .insert({
          subject: ticketData.subject,
          description: ticketData.description,
          category_id: ticketData.category_id,
          priority: ticketData.priority,
          created_by: ticketData.created_by,
        })
        .select()
        .single()

      if (ticketError) throw ticketError

      // Create initial message
      await supabase.from("ticket_messages").insert({
        ticket_id: ticket.id,
        user_id: ticketData.created_by,
        content: ticketData.description,
      })

      // Handle file attachments if any
      if (ticketData.attachments && ticketData.attachments.length > 0) {
        await this.uploadAttachments(ticket.id, ticketData.attachments, ticketData.created_by)
      }

      return ticket
    } catch (error) {
      console.error("Create ticket error:", error)
      throw error
    }
  }

  // Update ticket
  static async updateTicket(ticketId: string, updates: Partial<Ticket>) {
    try {
      const { data, error } = await supabase.from("tickets").update(updates).eq("id", ticketId).select().single()

      if (error) throw error

      return data
    } catch (error) {
      console.error("Update ticket error:", error)
      throw error
    }
  }

  // Add message to ticket
  static async addMessage(messageData: {
    ticket_id: string
    user_id: string
    content: string
    is_internal?: boolean
    attachments?: File[]
  }) {
    try {
      // Create message
      const { data: message, error: messageError } = await supabase
        .from("ticket_messages")
        .insert({
          ticket_id: messageData.ticket_id,
          user_id: messageData.user_id,
          content: messageData.content,
          is_internal: messageData.is_internal || false,
        })
        .select()
        .single()

      if (messageError) throw messageError

      // Handle file attachments if any
      if (messageData.attachments && messageData.attachments.length > 0) {
        await this.uploadAttachments(messageData.ticket_id, messageData.attachments, messageData.user_id, message.id)
      }

      // Update ticket updated_at
      await supabase.from("tickets").update({ updated_at: new Date().toISOString() }).eq("id", messageData.ticket_id)

      return message
    } catch (error) {
      console.error("Add message error:", error)
      throw error
    }
  }

  // Upload attachments
  static async uploadAttachments(ticketId: string, files: File[], userId: string, messageId?: string) {
    try {
      const attachments = []

      for (const file of files) {
        // Upload file to Supabase storage
        const fileName = `${Date.now()}-${file.name}`

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("attachments")
          .upload(fileName, file)

        if (uploadError) throw uploadError

        // Get public URL
        const {
          data: { publicUrl },
        } = supabase.storage.from("attachments").getPublicUrl(fileName)

        // Save attachment record
        const { data: attachment, error: attachmentError } = await supabase
          .from("attachments")
          .insert({
            ticket_id: ticketId,
            message_id: messageId,
            filename: fileName,
            original_filename: file.name,
            file_size: file.size,
            mime_type: file.type,
            file_url: publicUrl,
            uploaded_by: userId,
          })
          .select()
          .single()

        if (attachmentError) throw attachmentError

        attachments.push(attachment)
      }

      return attachments
    } catch (error) {
      console.error("Upload attachments error:", error)
      throw error
    }
  }

  // Delete ticket
  static async deleteTicket(ticketId: string) {
    try {
      const { error } = await supabase.from("tickets").delete().eq("id", ticketId)

      if (error) throw error
    } catch (error) {
      console.error("Delete ticket error:", error)
      throw error
    }
  }

  // Get ticket statistics
  static async getTicketStats(userId?: string, role?: string) {
    try {
      let query = supabase.from("tickets").select("status")

      // Filter by user if not admin/agent
      if (userId && role === "user") {
        query = query.eq("created_by", userId)
      } else if (userId && role === "agent") {
        query = query.eq("assigned_to", userId)
      }

      const { data, error } = await query

      if (error) throw error

      const stats = {
        total: data?.length || 0,
        open: data?.filter((t) => t.status === "open").length || 0,
        "in-progress": data?.filter((t) => t.status === "in-progress").length || 0,
        resolved: data?.filter((t) => t.status === "resolved").length || 0,
        closed: data?.filter((t) => t.status === "closed").length || 0,
      }

      return stats
    } catch (error) {
      console.error("Get ticket stats error:", error)
      throw error
    }
  }
}
