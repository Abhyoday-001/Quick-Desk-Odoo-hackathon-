import { supabase } from "./supabase"
import type { KnowledgeArticle } from "./supabase"

export class KnowledgeBaseService {
  // Get articles with filters
  static async getArticles(
    filters: {
      category?: string
      search?: string
      featured?: boolean
      published?: boolean
      page?: number
      limit?: number
    } = {},
  ) {
    try {
      let query = supabase.from("knowledge_articles").select(`
          *,
          category:categories(*),
          author:users(*)
        `)

      // Apply filters
      if (filters.published !== false) {
        query = query.eq("is_published", true)
      }

      if (filters.category && filters.category !== "all") {
        query = query.eq("category_id", filters.category)
      }

      if (filters.featured) {
        query = query.eq("is_featured", true)
      }

      if (filters.search) {
        query = query.or(
          `title.ilike.%${filters.search}%,content.ilike.%${filters.search}%,excerpt.ilike.%${filters.search}%`,
        )
      }

      // Pagination
      const page = filters.page || 1
      const limit = filters.limit || 10
      const from = (page - 1) * limit
      const to = from + limit - 1

      query = query.range(from, to)

      // Order by featured first, then by created_at desc
      query = query.order("is_featured", { ascending: false })
      query = query.order("created_at", { ascending: false })

      const { data, error, count } = await query

      if (error) throw error

      return { articles: data || [], total: count || 0 }
    } catch (error) {
      console.error("Get articles error:", error)
      throw error
    }
  }

  // Get single article
  static async getArticle(articleId: string) {
    try {
      const { data, error } = await supabase
        .from("knowledge_articles")
        .select(`
          *,
          category:categories(*),
          author:users(*)
        `)
        .eq("id", articleId)
        .single()

      if (error) throw error

      // Increment view count
      await supabase
        .from("knowledge_articles")
        .update({ view_count: (data.view_count || 0) + 1 })
        .eq("id", articleId)

      return data
    } catch (error) {
      console.error("Get article error:", error)
      throw error
    }
  }

  // Create article
  static async createArticle(articleData: {
    title: string
    content: string
    excerpt?: string
    category_id?: string
    author_id: string
    is_published?: boolean
    is_featured?: boolean
  }) {
    try {
      const { data, error } = await supabase.from("knowledge_articles").insert(articleData).select().single()

      if (error) throw error

      return data
    } catch (error) {
      console.error("Create article error:", error)
      throw error
    }
  }

  // Update article
  static async updateArticle(articleId: string, updates: Partial<KnowledgeArticle>) {
    try {
      const { data, error } = await supabase
        .from("knowledge_articles")
        .update(updates)
        .eq("id", articleId)
        .select()
        .single()

      if (error) throw error

      return data
    } catch (error) {
      console.error("Update article error:", error)
      throw error
    }
  }

  // Delete article
  static async deleteArticle(articleId: string) {
    try {
      const { error } = await supabase.from("knowledge_articles").delete().eq("id", articleId)

      if (error) throw error
    } catch (error) {
      console.error("Delete article error:", error)
      throw error
    }
  }

  // Like article
  static async likeArticle(articleId: string) {
    try {
      // Get current like count
      const { data: article, error: getError } = await supabase
        .from("knowledge_articles")
        .select("like_count")
        .eq("id", articleId)
        .single()

      if (getError) throw getError

      // Increment like count
      const { data, error } = await supabase
        .from("knowledge_articles")
        .update({ like_count: (article.like_count || 0) + 1 })
        .eq("id", articleId)
        .select()
        .single()

      if (error) throw error

      return data
    } catch (error) {
      console.error("Like article error:", error)
      throw error
    }
  }

  // Get popular articles
  static async getPopularArticles(limit = 5) {
    try {
      const { data, error } = await supabase
        .from("knowledge_articles")
        .select(`
          *,
          category:categories(*),
          author:users(*)
        `)
        .eq("is_published", true)
        .order("view_count", { ascending: false })
        .limit(limit)

      if (error) throw error

      return data || []
    } catch (error) {
      console.error("Get popular articles error:", error)
      throw error
    }
  }
}
