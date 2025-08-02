import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database
export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  role: "user" | "agent" | "admin"
  company?: string
  phone?: string
  location?: string
  bio?: string
  avatar_url?: string
  is_active: boolean
  email_verified: boolean
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  description?: string
  color: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Ticket {
  id: string
  ticket_number: string
  subject: string
  description: string
  status: "open" | "in-progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high" | "urgent"
  category_id?: string
  created_by: string
  assigned_to?: string
  resolved_at?: string
  closed_at?: string
  created_at: string
  updated_at: string
  // Relations
  category?: Category
  creator?: User
  assignee?: User
  messages?: TicketMessage[]
  attachments?: Attachment[]
}

export interface TicketMessage {
  id: string
  ticket_id: string
  user_id: string
  content: string
  is_internal: boolean
  created_at: string
  updated_at: string
  // Relations
  user?: User
  attachments?: Attachment[]
}

export interface Attachment {
  id: string
  ticket_id?: string
  message_id?: string
  filename: string
  original_filename: string
  file_size: number
  mime_type: string
  file_url: string
  uploaded_by: string
  created_at: string
  // Relations
  uploader?: User
}

export interface KnowledgeArticle {
  id: string
  title: string
  content: string
  excerpt?: string
  category_id?: string
  author_id: string
  is_published: boolean
  is_featured: boolean
  view_count: number
  like_count: number
  created_at: string
  updated_at: string
  // Relations
  category?: Category
  author?: User
}

export interface Notification {
  id: string
  user_id: string
  ticket_id?: string
  type: string
  title: string
  message: string
  is_read: boolean
  created_at: string
  // Relations
  ticket?: Ticket
}

export interface UserPreferences {
  id: string
  user_id: string
  email_notifications: boolean
  push_notifications: boolean
  ticket_updates: boolean
  weekly_digest: boolean
  marketing_emails: boolean
  created_at: string
  updated_at: string
}
